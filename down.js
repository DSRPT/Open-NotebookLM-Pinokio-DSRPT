module.exports = {
  run: [
    {
      when: "{{!which('docker')}}",
      method: "log",
      params: {
        text: "Docker is not installed. Install Docker Desktop (or docker engine) and re-run Shutdown."
      },
      next: "docker_missing"
    },
    {
      id: "docker_missing",
      when: "{{!which('docker')}}",
      method: "notify",
      params: {
        html: "Docker is not installed.<br/>Please install Docker Desktop (or docker engine) and re-run Shutdown."
      },
      next: null
    },
    {
      method: "shell.run",
      params: {
        message: "docker compose --env-file .env down"
      }
    }
  ]
}
