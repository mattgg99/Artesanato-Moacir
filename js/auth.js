// js/auth.js
import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Elementos de Login (caixa de cima)
const form = document.getElementById("form-login");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const erro = document.getElementById("erro");

// Elementos de Cadastro (caixa de baixo)
const cadastroEmail = document.getElementById("cadastro-email");
const cadastroSenha = document.getElementById("cadastro-senha");
const btnCadastrar = document.getElementById("btn-cadastrar");
const erroCadastro = document.getElementById("erro-cadastro");

// Login
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  erro.textContent = "";
  try {
    const cred = await signInWithEmailAndPassword(auth, email.value, senha.value);
    const snap = await getDoc(doc(db, "usuarios", cred.user.uid));
    const tipo = snap.data()?.tipo;
    location.href = tipo === "vendedor" ? "vendedor.html" : "cliente.html";
  } catch (err) {
    erro.textContent = "E-mail ou senha incorretos.";
  }
});

// Cadastro (sempre cria cliente)
btnCadastrar.addEventListener("click", async () => {
  erroCadastro.textContent = "";
  try {
    const cred = await createUserWithEmailAndPassword(auth, cadastroEmail.value, cadastroSenha.value);
    await setDoc(doc(db, "usuarios", cred.user.uid), {
      email: cadastroEmail.value,
      tipo: "cliente"
    });
    location.href = "cliente.html";
  } catch (err) {
    erroCadastro.textContent = "Não foi possível criar a conta: " + err.message;
  }
});
