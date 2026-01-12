module.exports = {
  daemon: true,
  run: [
    {
      when: "{{!which('docker')}}",
      method: "log",
      params: {
        text: "Docker is not installed. Install Docker Desktop (or docker engine) and re-run Start."
      },
      next: "docker_missing"
    },
    {
      id: "docker_missing",
      when: "{{!which('docker')}}",
      method: "notify",
      params: {
        html: "Docker is not installed.<br/>Please install Docker Desktop (or docker engine) and re-run Start."
      },
      next: null
    },
    {
      method: "shell.run",
      params: {
        message: [
          "docker compose --env-file .env up -d",
          "echo http://127.0.0.1:8502",
          "docker compose --env-file .env logs -f"
        ],
        on: [{
          event: "/(http:\\/\\/[0-9.:]+)/",
          done: true
        }]
      }
    },
    {
      method: "local.set",
      params: {
        url: "{{input.event[1]}}"
      }
    },
    {
      method: "local.set",
      params: {
        localhost_url: "http://localhost:8502"
      }
    }
  ]
}
