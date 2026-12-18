(function () {
	const STATUS_LABELS = {
		todo: "To Do",
		in_progress: "In Progress",
		done: "Done"
	};

	window.projectWorkspace = function () {
		return {
			tab: "overview",
			tasks: [],
			initialTasks: [],
			dirty: false,
			toast: "",
			toastTimer: null,

			init() {
				try {
					const dataEl = document.getElementById("project-board-data");
					const parsed = dataEl ? JSON.parse(dataEl.textContent) : [];
					this.initialTasks = parsed;
					this.tasks = JSON.parse(JSON.stringify(parsed));
				} catch (error) {
					this.initialTasks = [];
					this.tasks = [];
				}

				const hash = window.location.hash.replace("#", "");
				if (hash === "tasks") {
					this.tab = "tasks";
				}
			},

			destroy() {
				if (this.toastTimer) {
					clearTimeout(this.toastTimer);
				}
			},

			setTab(nextTab) {
				if (nextTab !== "overview" && nextTab !== "tasks") {
					return;
				}
				this.tab = nextTab;
				const suffix = nextTab === "tasks" ? "#tasks" : "";
				window.history.replaceState(
					null,
					"",
					window.location.pathname + window.location.search + suffix
				);
			},

			column(status) {
				return this.tasks.filter((task) => task.status === status);
			},

			count(status) {
				return this.tasks.filter((task) => task.status === status).length;
			},

			get progress() {
				if (!this.tasks.length) {
					return 0;
				}
				const done = this.tasks.filter((task) => task.status === "done").length;
				return Math.round((done / this.tasks.length) * 100);
			},

			move(task, status) {
				if (!task || task.status === status || !STATUS_LABELS[status]) {
					return;
				}
				task.status = status;
				this.dirty = true;
				this.notify('Moved "' + task.title + '" to ' + STATUS_LABELS[status] + ".");
			},

			reset() {
				this.tasks = JSON.parse(JSON.stringify(this.initialTasks));
				this.dirty = false;
				this.notify("Board reset to its original state.");
			},

			notify(message) {
				this.toast = message;
				if (this.toastTimer) {
					clearTimeout(this.toastTimer);
				}
				this.toastTimer = setTimeout(() => {
					this.toast = "";
				}, 2800);
			}
		};
	};
})();
