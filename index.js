const prompt = require("prompt-sync")()
const Usuario = require("./class/Usuario")

let usuarios = []

while (true) {
  let nome = prompt("Digite o nome do usuário: ")
  let idade = parseInt(prompt("Digite a idade do usuário: "))
  let email = prompt("Digite o email do usuário: ")

  let ativoInput = prompt("Usuário ativo? [S/N]: ").toLowerCase()

  if (ativoInput !== "s" && ativoInput !== "n") {
    console.log("Dado incorreto!")
    break
  }

  let user = new Usuario(nome, idade, email)
  user.ativo = ativoInput === "s"
  usuarios.push(user)

  let continuar = prompt("Deseja adicionar outro usuário? [S/N]: ").toUpperCase()
  if (continuar === "N") {
    console.log("==========================")
    for (let u of usuarios) {
      u.mostrarDados()
      console.log("==========================")
    }
    Usuario.contarUsuarios()
    break
  } else if (continuar !== "S") {
    console.log("Dado incorreto!")
    break
  }
}
