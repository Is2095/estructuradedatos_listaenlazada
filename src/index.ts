import ListaEnlazada from "./linkedList/listaEnlazada";

const nuevaLista = new ListaEnlazada();

nuevaLista.agregarTab({id:1, str: "www.google.com"})
nuevaLista.agregarTab({id:2, str: "www.facebook.com"})
nuevaLista.agregarTab({id:3, str: "www.instagram.com"})
nuevaLista.agregarTab({id:4, str: "www.pagina2.com"})
nuevaLista.agregarTab({id:5, str: "www.pagina3.com"})
nuevaLista.agregarTab({id:6, str: "www.pagina4.com"})

console.log("*****************");
nuevaLista.imprimirTabs()
nuevaLista.cerrarTab(1)

console.log("------------------");

nuevaLista.imprimirTabs()
// console.log(nuevaLista, "lista");