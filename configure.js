module.exports = {
  run: [
    {
      method: "input",
      params: {
        title: "Open Notebook Settings",
        description: "Update API keys and connection settings.",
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
    }
  ]
}
