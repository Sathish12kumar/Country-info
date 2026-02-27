const ContryInfo = ({ contry, setpage, page, count, setpopup, setSearch }) => {
  const prevPage = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (page != 0) {
      setpage((c) => c - 9);
    }
  };
  const nextPage = () => {
    setpage((c) => c + 9);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const showdetails = (v) => {
    setpopup((v) => !v);
    setSearch((c) => ({ ...c, content: v }));
  };
  return (
    <div className="country-info">
      <ul>
        {contry?.map((v, idx) => (
          <li key={idx} className="box" onClick={() => showdetails(v.cca2)}>
            <img src={v.flags.svg} alt={v.name.common} />
            <span className="name">{v.name.common}</span>
          </li>
        ))}
      </ul>
      {count > 10 && (
        <div className="btns">
          <button onClick={prevPage} disabled={page == 0}>
            <i className="fa-solid fa-angle-left"></i>
          </button>
          <button onClick={nextPage} disabled={page - 9 >= count}>
            <i className="fa-solid fa-angle-right"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default ContryInfo;
