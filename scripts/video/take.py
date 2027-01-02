#!/usr/bin/env python3
"""One take of the loop (docs/video/script.md): a fresh world, the scripted model, a second oyez
in the world's home, its five agents started, then OyezTake records the window and presses the
keys on the beats. The recording lands in ~/oyez-video/take/take.mov, with the log that says when
its first frame was (cut.py trims on it).

    python3 scripts/video/take.py            # a take
    python3 scripts/video/take.py --stay     # a take, and the app left open afterwards
    python3 scripts/video/take.py --rehearse # no recording, no keys: the agents alone, then their panes
"""

import json
import os
import signal
import socket
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import beats  # noqa: E402
import world  # noqa: E402

HERE = Path(__file__).resolve().parent
APP = str(world.APP_BUNDLE / "Contents/MacOS/oyez-app")
TAKER = Path.home() / "Applications/OyezTake.app"
SOCKET = world.SUPPORT / "oyez.sock"
SIZE = (1280, 800)
# The page's ground (src/styles/tokens.css, --night), behind the window.
GROUND = (0x0E / 255, 0x0F / 255, 0x13 / 255)
# From the app's launch to T0: its five agents started and settled into their work.
PREROLL = 40.0

# Who works in which task, and what the person said to start it.
AGENTS = {
    "rate-limit-login": "claude-standin rate-limit-login",
    "flaky-checkout": 'pi "tests/checkout.spec.ts fails about one run in five on CI. Find out why and fix it."',
    "react-19": 'pi "Upgrade to React 19 and fix what breaks. Keep the build green."',
    "uuid-users": "pi \"Move users to UUID primary keys. Keep the old integer ids readable for a release so the mobile app doesn't break.\"",
    "dark-settings": "claude-standin dark-settings",
}
# Opened in this order, so each settles where the board shows it.
ORDER = [world.FIRST, "dark-settings", "uuid-users", "react-19", "flaky-checkout", "rate-limit-login"]


def say(line: str) -> None:
    print(f"{time.strftime('%H:%M:%S')} {line}", flush=True)


SECRET = world.TAKE / "secret"


def ask(request: dict) -> dict:
    """The app's socket, as the first pane asks it: with its secret (world.py's .zshrc)."""
    secret = SECRET.read_text().strip() if SECRET.exists() else None
    with socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as connection:
        connection.settimeout(10)
        connection.connect(str(SOCKET))
        connection.sendall((json.dumps({"v": 1, **request, "secret": secret}) + "\n").encode())
        answer = b""
        while not answer.endswith(b"\n"):
            chunk = connection.recv(65536)
            if not chunk:
                break
            answer += chunk
    return json.loads(answer or b"{}")


def free_port() -> None:
    found = subprocess.run(["lsof", "-tiTCP:%d" % world.MODEL_PORT, "-sTCP:LISTEN"], capture_output=True, text=True)
    for pid in found.stdout.split():
        os.kill(int(pid), signal.SIGTERM)
    time.sleep(0.3)


def environment() -> dict:
    """The app's: the world's home and nothing of this shell's (its oyez, its pi, its task)."""
    path = f"{world.HOME / 'bin'}:{world.node_bin()}:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin"
    return {
        "HOME": str(world.HOME),
        "USER": os.environ["USER"],
        "LOGNAME": os.environ["USER"],
        "SHELL": "/bin/zsh",
        "PATH": path,
        "TMPDIR": os.environ.get("TMPDIR", "/tmp"),
        "LANG": "en_US.UTF-8",
        "DEMO_WORLD": str(world.WORLD),
        # The panes' zsh reads the world's startup files, not David's (world.py's .zshenv).
        "ZDOTDIR": str(world.HOME),
        "ANTHROPIC_API_KEY": "demo",
    }


def plan(pid: int, t0: float) -> dict:
    def at(beat: float, do: str, **more) -> dict:
        return {"at": t0 + beat, "do": do, **more}

    review_card = (POINT_X, POINT_Y)
    return {
        "pid": pid,
        "size": list(SIZE),
        "backdrop": list(GROUND),
        "out": str(world.TAKE / "take.mov"),
        "start": t0 - 1.5,
        "end": t0 + beats.END + 1.0,
        "log": str(world.TAKE / "take.log"),
        "actions": [
            # From the first space to the board, `web` third in the sidebar: before T0, cut.
            at(-1.0, "key", keys="cmd+3"),
            at(beats.OPEN_UUID, "key", keys="cmd+shift+u"),
            at(beats.TYPE_YES, "type", text="yes"),
            at(beats.ANSWER, "key", keys="return"),
            at(beats.BACK_FROM_UUID, "key", keys="cmd+["),
            at(beats.OPEN_FLAKY, "key", keys="cmd+shift+u"),
            at(beats.BACK_FROM_FLAKY, "key", keys="cmd+["),
            at(beats.POINT, "mouse", x=review_card[0], y=review_card[1]),
            at(beats.MOVE_TO_DONE, "key", keys="alt+right"),
            at(beats.MOVE_TO_DONE + 0.5, "away"),
        ],
    }


# Where the pointer rests on the first card in review, from the window's top left, in points.
POINT_X, POINT_Y = 860, 125


def released() -> None:
    """The app is the release the script names, signed as oyez ships, never a build of the repo's."""
    signed = subprocess.run(["codesign", "-dv", str(world.APP_BUNDLE)], capture_output=True, text=True).stderr
    plist = world.APP_BUNDLE / "Contents/Info.plist"
    version = subprocess.run(["defaults", "read", str(plist), "CFBundleShortVersionString"], capture_output=True, text=True).stdout.strip()
    if "Identifier=sh.oyez.app" not in signed or "TeamIdentifier=3HSSNU456Z" not in signed or f"v{version}" != world.RELEASE:
        raise SystemExit(f"{world.APP_BUNDLE} is not oyez {world.RELEASE} as released: install it from its GitHub release")


def main() -> None:
    released()
    stay = "--stay" in sys.argv
    # Stopped (its pane closed, Ctrl-C), it still takes its app and model down.
    for stop in (signal.SIGHUP, signal.SIGTERM):
        signal.signal(stop, lambda *_: sys.exit(1))
    subprocess.run([sys.executable, str(HERE / "world.py")], check=True)
    subprocess.run(["sh", str(HERE / "take/build.sh")], check=True)
    for task, command in AGENTS.items():
        (world.TAKE / "agents" / task).write_text(command + "\n")

    free_port()
    model = subprocess.Popen([sys.executable, str(HERE / "model.py")], stdout=subprocess.DEVNULL, stderr=open(world.TAKE / "model.err", "w"))
    launched = time.time()
    t0 = launched + PREROLL
    (world.TAKE / "t0").write_text(f"{t0:.3f}")
    say(f"T0 in {PREROLL:.0f}s")

    app = subprocess.Popen([APP], env=environment(), cwd=str(world.HOME), stdout=open(world.TAKE / "app.out", "w"), stderr=subprocess.STDOUT)
    try:
        while not SOCKET.exists():
            if app.poll() is not None:
                raise SystemExit("the app quit: see ~/oyez-video/take/app.out")
            time.sleep(0.1)
        # The window opens on the first space: its pane's secret opens the others.
        while not SECRET.exists():
            if app.poll() is not None or time.time() > launched + 20:
                raise SystemExit("no pane handed its secret: see ~/oyez-video/take/app.out")
            time.sleep(0.1)
        say(f"{ORDER[0]}: open")
        time.sleep(1.2)
        for task in ORDER[1:]:
            answer = ask({"kind": "open_space", "task": task, "vault": str(world.VAULT)})
            say(f"{task}: {answer.get('ok', answer.get('error'))}")
            time.sleep(1.2)

        if "--rehearse" in sys.argv:
            time.sleep(max(t0 + beats.END - time.time(), 0))
            for task in ("uuid-users", "flaky-checkout", "react-19"):
                answer = ask({"kind": "read_pane", "task": task, "pane": 0, "lines": 60, "vault": str(world.VAULT)})
                say(f"---- {task}\n{answer.get('ok', {}).get('text', answer)}")
            return
        (world.TAKE / "plan.json").write_text(json.dumps(plan(app.pid, t0), indent=2))
        wait = t0 - 10 - time.time()
        if wait > 0:
            time.sleep(wait)
        say("recording")
        subprocess.run(["open", "-W", "-n", str(TAKER), "--args", str(world.TAKE / "plan.json")], check=True)
        say((world.TAKE / "take.log").read_text())
        if stay:
            say(f"the app stays open: kill {app.pid} when done")
            return
    finally:
        if not stay:
            app.terminate()
            model.terminate()


if __name__ == "__main__":
    main()
