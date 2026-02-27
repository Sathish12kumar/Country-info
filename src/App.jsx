import { useEffect, useState } from "react";
import "./App.css";
import ContryInfo from "./components/ContryInfo";
import useMapping from "./components/useMapping";
import ContryDetails from "./components/ContryDetails";

const NoData = () => {
  return (
    <div className="datas">
      <div className="icon">
        <i className="fa-solid fa-skull"></i>
      </div>
      <div className="info-icon">no data found!</div>
    </div>
  );
};

function App() {
  const [search, setSearch] = useState({
    category: "name",
    value: "",
    content: "",
  });
  const [popup, setpopup] = useState(false);
  const [page, setpage] = useState(0);
  const {
    contry,
    getallcountry,
    getbyname,
    getbycode,
    getbycurrency,
    getbycapital,
    getbylang,
    getbyregion,
  } = useMapping();
  const numofcountry = contry.length;

  const searchbtn = () => {
    if (search.value.trim() != "") {
      if (search.category == "name") {
        getbyname(search.value);
      } else if (search.category == "code") {
        getbycode(search.value);
      } else if (search.category == "currency") {
        getbycurrency(search.value);
      } else if (search.category == "captial") {
        getbycapital(search.value);
      } else if (search.category == "lang") {
        getbylang(search.value);
      } else if (search.category == "region") {
        getbyregion(search.value);
      }
    }
  };

  const keyevent = (e) => {
    if (e.key == "Enter" || e.key == "enter") {
      searchbtn();
    }
  };

  useEffect(() => {
    getallcountry();
  }, []);
  return (
    <>
      <div className="search-bar">
        <div className="ipt">
          <select
            id="filter"
            onChange={(e) =>
              setSearch((val) => ({ ...val, category: e.target.value }))
            }
            value={search.category}
          >
            <option value="name" selected>
              name
            </option>
            <option value="code">code</option>
            <option value="currency">currency</option>
            <option value="lang">lang</option>
            <option value="captial">captial</option>
            <option value="region">region</option>
            <option value="subregion">subregion</option>
          </select>
          <input
            type="text"
            placeholder="Enter country name , code , capital , etc..."
            onChange={(e) =>
              setSearch((val) => ({ ...val, value: e.target.value }))
            }
            onKeyDown={keyevent}
          />
          <button onClick={searchbtn}>
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </div>
      </div>
      {contry?.status != 404 ? (
        <ContryInfo
          contry={contry.slice(page, page + 9)}
          page={page}
          setpage={setpage}
          count={numofcountry}
          setpopup={setpopup}
          setSearch={setSearch}
        />
      ) : (
        <NoData />
      )}
      {popup && (
        <ContryDetails setpopup={setpopup} countrycode={search.content} />
      )}
    </>
  );
}

export default App;
