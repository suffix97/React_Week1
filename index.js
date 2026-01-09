const { useState } = React;

const App = () => {
  const products = [
    {
      category: "甜甜圈",
      content: "尺寸：14x14cm",
      description:
        "濃郁的草莓風味，中心填入滑順不膩口的卡士達內餡，帶來滿滿幸福感！",
      id: "-L9tH8jxVb2Ka_DYPwng",
      is_enabled: 1,
      origin_price: 150,
      price: 99,
      title: "草莓莓果夾心圈",
      unit: "元",
      num: 10,
      imageUrl: "https://images.unsplash.com/photo-1583182332473-b31ba08929c8",
      imagesUrl: [
        "https://images.unsplash.com/photo-1626094309830-abbb0c99da4a",
        "https://images.unsplash.com/photo-1559656914-a30970c1affd",
      ],
    },
    {
      category: "蛋糕",
      content: "尺寸：6寸",
      description:
        "蜜蜂蜜蛋糕，夾層夾上酸酸甜甜的檸檬餡，清爽可口的滋味讓人口水直流！",
      id: "-McJ-VvcwfN1_Ye_NtVA",
      is_enabled: 1,
      origin_price: 1000,
      price: 900,
      title: "蜂蜜檸檬蛋糕",
      unit: "個",
      num: 1,
      imageUrl:
        "https://images.unsplash.com/photo-1627834377411-8da5f4f09de8?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1001&q=80",
      imagesUrl: [
        "https://images.unsplash.com/photo-1618888007540-2bdead974bbb?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=987&q=80",
      ],
    },
    {
      category: "蛋糕",
      content: "尺寸：6寸",
      description: "法式煎薄餅加上濃郁可可醬，呈現經典的美味及口感。",
      id: "-McJ-VyqaFlLzUMmpPpm",
      is_enabled: 1,
      origin_price: 700,
      price: 600,
      title: "暗黑千層",
      unit: "個",
      num: 15,
      imageUrl:
        "https://images.unsplash.com/photo-1505253149613-112d21d9f6a9?ixid=MnwxMjA3fDB8MHxzZWFyY2h8NDZ8fGNha2V8ZW58MHx8MHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=60",
      imagesUrl: [
        "https://images.unsplash.com/flagged/photo-1557234985-425e10c9d7f1?ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTA5fHxjYWtlfGVufDB8fDB8fA%3D%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=60",
        "https://images.unsplash.com/photo-1540337706094-da10342c93d8?ixid=MnwxMjA3fDB8MHxzZWFyY2h8NDR8fGNha2V8ZW58MHx8MHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=60",
      ],
    },
  ];

  const [tempProduct, setTempProduct] = useState(null);

  let listforRender = products.map((item) => {
    return (
      <tr key={item.id}>
        <th scope="row">{item.title}</th>
        <td>{item.origin_price}</td>
        <td>{item.price}</td>
        <td>{item.is_enabled ? "啟用" : "未啟用"}</td>
        <td>
          <button
            type="button"
            onClick={() => productDetail(item)}
            className="btn btn-outline-primary"
          >
            詳細內容
          </button>
        </td>
      </tr>
    );
  });
  // 渲染 product detail
  const productDetail = (data) => {
    setTempProduct(
      <div className="card mx-auto" style={{ width: "40rem" }}>
        <div className="container">
          <div id="carouselExample" className="carousel slide">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  src={data.imageUrl}
                  className="d-block w-100"
                  alt="Main Image"
                  style={{ height: "500px", objectFit: "cover" }}
                />
              </div>
              {data.imagesUrl.map((image, index) => {
                return (
                  <div className="carousel-item" key={index}>
                    <img
                      src={image}
                      className="d-block w-100 img-fluid"
                      style={{ height: "500px", objectFit: "cover" }}
                      alt=""
                    />
                  </div>
                );
              })}

              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExample"
                data-bs-slide="prev"
              >
                <span
                  className="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExample"
                data-bs-slide="next"
              >
                <span
                  className="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>

          <div className="card-body">
            <h5 className="card-title">{data.title}</h5>
            <div className="card-text">
              <ul className="list-group list-group-flush">
                <li className="list-group-item">分類：{data.category}</li>
                <li className="list-group-item">{data.content}</li>
                <li className="list-group-item">描述：{data.description}</li>
                <li className="list-group-item">
                  價格：
                  <span
                    style={{ color: "gray", textDecoration: "line-through" }}
                  >
                    {data.origin_price}
                  </span>
                  <span>/{data.price} 元</span>
                </li>
              </ul>
            </div>
            <a
              href="#"
              className="btn btn-primary"
              onClick={removeProductDetail}
            >
              關閉
            </a>
          </div>
        </div>
      </div>
    );
  };

  //   關閉product detail
  const removeProductDetail = () => {
    setTempProduct(null);
  };

  return (
    <>
      <div className="container">
        <table className="table caption-top">
          <caption className="fs-4">產品列表</caption>
          <thead>
            <tr>
              <th scope="col">產品名稱</th>
              <th scope="col">產品原價</th>
              <th scope="col">產品售價</th>
              <th scope="col">是否啟用</th>
              <th scope="col">查看細節</th>
            </tr>
          </thead>
          <tbody className="table-group-divider">{listforRender}</tbody>
        </table>
      </div>
      {/* product detail */}
      <div className="container">{tempProduct}</div>
    </>
  );
};
console.log("test");
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
