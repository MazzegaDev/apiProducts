import productEntity from "../entities/productEntity.js";

let productDB = [];

productDB.push(new productEntity("Banana", "12", "5"));
productDB.push(new productEntity("Apple", "9", "10"));

export default class productRepository {
  searchID(id) {
    //Filtra o array original criando um novo com apenas id correspondentes ao do parametro
    let newDB = productDB.filter((x) => x.id == id);
    return newDB.length > 0; //Returna true se seu tamanho e maior que 0, ou seja se encontrou resultados
  }

  delete(id) {
    //Reatribui o array com todos id que forem diferentes doque se deseje excluir
    productDB = productDB.filter((x) => x.id != id);
  }

  newProduct(productEntity){
    productDB.push(productEntity);
    return true;
  }

  list() {
    return productDB;
  }
}
