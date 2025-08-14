import productEntity from "../entities/productEntity.js";
import productRepository from "../repositories/productRepository.js";

export default class productController {
  newProduct(req, res) {
    try {
      const { name, price, id } = req.body;
      //Verifica se e diferente de undefined
      if (name && price && id) {
        let entity = new productEntity(name, price, id);
        let repo = new productRepository();
        let insert = repo.newProduct(entity);
        if (insert == true) {
          return res
            .status(200)
            .json({ msg: "A new product as sucessfuly add" });
        } else {
          //Erro no banco
          throw new Error(
            "A erro happen on add new product. The information not persisted on data base."
          );
        }
      } else {
        return res
          .status(400)
          .json({ msg: "You need to provide a valid name, price and id" });
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json({ msg: "Not able to add a new product" });
    }
  }

  list(req, res) {
    try {
      let repo = new productRepository();
      let list = repo.list();
      if (list.length > 0) {
        return res.status(200).json(list);
      } else {
        return res
          .status(404)
          .json({ msg: "Data base as nothing on it to show" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({ msg: "Error on processing the requisiton" });
    }
  }

  delete(req, res) {
    try {
      const { id } = req.params;
      let repo = new productRepository();
      let findId = repo.searchID(id);
      if (findId) {
        repo.delete(id);
        return res
          .status(200)
          .json({ msg: `Product with ID:${id} as been removed.` });
      } else {
        return res
          .status(400)
          .json({ msg: `Product with ${id} does not exist to be removed.` });
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json({msg: error.message})
    }
  }
}
