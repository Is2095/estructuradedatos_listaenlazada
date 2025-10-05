import type { Tab } from "../interface/TabInterface";

class ListaEnlazadaNodo {
  public data: Tab;
  public next: ListaEnlazadaNodo | null;

  constructor(data: Tab) {
    this.data = data;
    this.next = null;
  }
}

export default class ListaEnlazada {
  private head: ListaEnlazadaNodo | null = null;

  constructor() {}

  agregarTab = (tab: Tab) => {
    const nuevoNodo = new ListaEnlazadaNodo(tab);
    if (!this.head) {
      this.head = nuevoNodo;
    } else {
      let iteradorDeNodos = this.head;
      while (iteradorDeNodos.next) iteradorDeNodos = iteradorDeNodos.next;
      iteradorDeNodos.next = nuevoNodo;
    }
    return `Tab ${tab} agregada con éxito`;
  };

  imprimirTabs = () => {
    if (!this.head) return console.log("No hay nodos en la lista enlasada");
    else {
      let iteradorNodos: ListaEnlazadaNodo | null = this.head;
      while (iteradorNodos) {
        console.log(
          `La tab actual tiene id: ${iteradorNodos.data.id} y visita la página: ${iteradorNodos.data.str}`
        );
        iteradorNodos = iteradorNodos.next;
      }
    }
  };

  cerrarTab = (id: number) => {
    if (!this.head) return console.log("No hay tabs para eliminar");
    else {
      let iteradorDeNodos: ListaEnlazadaNodo | null = this.head;
      
      while (iteradorDeNodos.next) {
        
        if (iteradorDeNodos.data.id === id && iteradorDeNodos.next === null) return (this.head = null);
        if (iteradorDeNodos.data.id === id ) return (this.head = iteradorDeNodos.next);
        if (iteradorDeNodos.next.data.id === id) {
          iteradorDeNodos.next = iteradorDeNodos.next.next;
          return;
        }
        iteradorDeNodos = iteradorDeNodos.next;
      }
      console.log(`No se encontró el tab con el id ${id}`);
    }
  };
}
