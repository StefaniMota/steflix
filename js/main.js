function entrar() {
    // console.log("vamos ver se funciona");
    // let email ="teste@teste";
    // console.log(email);
    // alert('entrando...');
    let email = document.getElementById('email').value;
    let senha = document.getElementById('senha')value;
    // estrutura condicional
    if(email== 'stefanimotasilva23@gmail.com' && senha =='123456') {
       Swal.fire({
            title: "Acesso Permitido!",
            text: "Seja Bemvindo a nossa plataforma!",
            icon: "success"   
    } else {
        Swal.fire({
            title: "Acesso negado!",
            text: "Usuario e/ou senha invalidos!",
            icon: "error"
    }
    console.log(email.senha);
}