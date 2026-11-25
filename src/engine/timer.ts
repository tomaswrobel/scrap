/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT
 * @fileoverview Engine's timer utility
 * @copyright Tomáš Wróbel 2026
 */
type TimerListener = [pid: number, time: number, callback: () => void];
class Timer {
	now = Date.now();
	listeners: TimerListener[] = [];

    private createListener(time: number, callback: () => void): TimerListener {
        return [
            window.setTimeout(callback, time - (Date.now() - this.now)),
            time,
            callback,
        ];
	}

	public reset() {
        this.now = Date.now();

        this.listeners = this.listeners.map(([pid, time, callback]) => {
            window.clearTimeout(pid);
            return this.createListener(time, callback);
        });
	}

	public whenElapsed(time: number, callback: () => void) {
		this.listeners.push(this.createListener(time, callback));
	}
}

export default Timer;
