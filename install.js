module.exports = {
  run: [
    {
      when: "{{!which('docker')}}",
      method: "log",
      params: {
        text: "Docker is not installed. Install Docker Desktop (or docker engine) and re-run Install."
      },
      next: "docker_missing"
    },
    {
      id: "docker_missing",
      when: "{{!which('docker')}}",
      method: "notify",
      params: {
        html: "Docker is not installed.<br/>Please install Docker Desktop (or docker engine) and re-run Install."
      },
      next: null
    },
    {
      method: "input",
      params: {
        title: "Open Notebook Settings",
        description: "Set API keys and connection settings. You can re-run Configure later to change these.",
        form: [
          {
            key: "OPENAI_API_KEY",
            title: "OpenAI API Key",
            type: "password",
            placeholder: "sk-...",
            default: ""
          },
          {
            key: "API_URL",
            title: "API_URL",
            description: "Backend API base URL. Use a remote URL for remote access.",
            placeholder: "http://localhost:5055",
            default: "http://localhost:5055"
          },
          {
            key: "SURREAL_URL",
            title: "SURREAL_URL",
            placeholder: "ws://localhost:8000/rpc",
            default: ""
          },
          {
            key: "SURREAL_USER",
            title: "SURREAL_USER",
            placeholder: "root",
            default: ""
          },
          {
            key: "SURREAL_PASSWORD",
            title: "SURREAL_PASSWORD",
            type: "password",
            placeholder: "password",
            default: ""
          },
          {
            key: "SURREAL_NAMESPACE",
            title: "SURREAL_NAMESPACE",
            placeholder: "open_notebook",
            default: ""
          },
          {
            key: "SURREAL_DATABASE",
            title: "SURREAL_DATABASE",
            placeholder: "open_notebook",
            default: ""
          }
        ]
      }
    },
    {
      method: "fs.write",
      params: {
        path: ".env",
        text: "OPENAI_API_KEY={{input.OPENAI_API_KEY}}\nAPI_URL={{input.API_URL}}\nSURREAL_URL={{input.SURREAL_URL}}\nSURREAL_USER={{input.SURREAL_USER}}\nSURREAL_PASSWORD={{input.SURREAL_PASSWORD}}\nSURREAL_NAMESPACE={{input.SURREAL_NAMESPACE}}\nSURREAL_DATABASE={{input.SURREAL_DATABASE}}\n"
      }
    },
    {
      method: "fs.write",
      params: {
        path: "docker-compose.yml",
        text: "services:\n  open_notebook:\n    image: lfnovo/open_notebook:v1-latest-single\n    ports:\n      - \"8502:8502\"\n      - \"5055:5055\"\n    volumes:\n      - \"./notebook_data:/app/data\"\n      - \"./surreal_data:/mydata\"\n    environment:\n      - OPENAI_API_KEY=${OPENAI_API_KEY}\n      - API_URL=${API_URL}\n      - SURREAL_URL=${SURREAL_URL}\n      - SURREAL_USER=${SURREAL_USER}\n      - SURREAL_PASSWORD=${SURREAL_PASSWORD}\n      - SURREAL_NAMESPACE=${SURREAL_NAMESPACE}\n      - SURREAL_DATABASE=${SURREAL_DATABASE}\n"
      }
    },
    {
      method: "shell.run",
      params: {
        message: [
          "node -e \"require('fs').mkdirSync('notebook_data',{recursive:true})\"",
          "node -e \"require('fs').mkdirSync('surreal_data',{recursive:true})\""
        ]
      }
    },
    {
      when: "{{!exists('app/.git')}}",
      method: "shell.run",
      params: {
        message: "git clone https://github.com/lfnovo/open-notebook app"
      }
    }
  ]
}
