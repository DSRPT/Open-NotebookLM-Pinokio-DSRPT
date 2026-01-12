const path = require("path")

module.exports = {
  version: "5.0",
  title: "Open Notebook",
  description: "Open Notebook launcher using the official Docker image.",
  menu: async (kernel, info) => {
    let installing = info.running("install.js")
    let configuring = info.running("configure.js")
    let running = info.running("start.js")
    let updating = info.running("update.js")
    let resetting = info.running("reset.js")
    let installed = info.exists("docker-compose.yml")

    if (installing) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Installing",
        href: "install.js"
      }]
    }

    if (configuring) {
      return [{
        default: true,
        icon: "fa-solid fa-gear",
        text: "Configuring",
        href: "configure.js"
      }]
    }

    if (installed) {
      if (running) {
        let local = kernel.memory.local[path.resolve(__dirname, "start.js")]
        let webUrl = "http://localhost:8502"
        if (local && (local.localhost_url || local.url)) {
          webUrl = local.localhost_url || local.url
        }
        return [{
          default: true,
          popout: true,
          icon: "fa-solid fa-rocket",
          text: "Open Web UI",
          href: webUrl
        }, {
          icon: "fa-solid fa-terminal",
          text: "Terminal",
          href: "start.js"
        }, {
          icon: "fa-solid fa-power-off",
          text: "Shutdown",
          href: "down.js"
        }]
      }

      if (updating) {
        return [{
          default: true,
          icon: "fa-solid fa-arrows-rotate",
          text: "Updating",
          href: "update.js"
        }]
      }

      if (resetting) {
        return [{
          default: true,
          icon: "fa-solid fa-broom",
          text: "Resetting",
          href: "reset.js"
        }]
      }

      return [{
        default: true,
        icon: "fa-solid fa-power-off",
        text: "Start",
        href: "start.js"
      }, {
        icon: "fa-solid fa-gear",
        text: "Configure",
        href: "configure.js"
      }, {
        icon: "fa-solid fa-arrows-rotate",
        text: "Update",
        href: "update.js"
      }, {
        icon: "fa-solid fa-broom",
        text: "Factory Reset",
        href: "reset.js"
      }, {
        icon: "fa-solid fa-plug",
        text: "Re-run Install",
        href: "install.js"
      }]
    }

    return [{
      default: true,
      icon: "fa-solid fa-plug",
      text: "Install",
      href: "install.js"
    }]
  }
}
