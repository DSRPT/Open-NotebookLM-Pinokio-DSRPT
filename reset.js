module.exports = {
  run: [
    {
      when: "{{which('docker')}}",
      method: "shell.run",
      params: {
        message: "docker compose --env-file .env down"
      }
    },
    {
      method: "shell.run",
      params: {
        message: "node -e \"const fs=require('fs'); const paths=['app','notebook_data','surreal_data','.env','docker-compose.yml']; for (const p of paths){ if(fs.existsSync(p)){ fs.rmSync(p,{recursive:true,force:true}); } }\""
      }
    }
  ]
}
