module.exports = {
  run: [
    {
      when: "{{!which('docker')}}",
      method: "log",
      params: {
        text: "Docker is not installed. Install Docker Desktop (or docker engine) and re-run Update."
      },
      next: "docker_missing"
    },
    {
      id: "docker_missing",
      when: "{{!which('docker')}}",
      method: "notify",
      params: {
        html: "Docker is not installed.<br/>Please install Docker Desktop (or docker engine) and re-run Update."
      },
      next: null
    },
    {
      method: "shell.run",
      params: {
        message: "docker compose --env-file .env pull"
      }
    },
    {
      when: "{{exists('app/.git')}}",
      method: "shell.run",
      params: {
        path: "app",
        message: "git pull"
      }
    }
  ]
}
