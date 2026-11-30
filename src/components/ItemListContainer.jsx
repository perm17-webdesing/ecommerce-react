const ItemListContainer = ({ mensaje }) => {
    return (
        <div className="position-relative overflow-hidden p-3 p-md-5  text-center fondo-hero">
    <div className="col-md-6 p-lg-5 mx-auto my-5">
      <h1 className="display-3 fw-bold">{mensaje}</h1>
    </div>

  </div>


    );
  };
  
  export default ItemListContainer;
  