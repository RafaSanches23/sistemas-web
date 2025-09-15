document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('cadastroCliente');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Cadastro realizado com sucesso!');
            form.reset();
        });
    }
});