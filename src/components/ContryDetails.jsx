import React, { useEffect } from "react";
import useMapping from "./useMapping";

const ContryDetails = ({ setpopup, countrycode }) => {
  const { contry, getbycode } = useMapping();
  useEffect(() => {
    getbycode(countrycode);
  }, []);

  return (
    <div className="details">
      <div className="content">
        {contry?.map((v) => (
          <div className="detail-box">
            <div className="imgs">
              <img src={v.flags.svg} />
              <div className="name">{v.name.common}</div>
            </div>
            <table border={0}>
              <tbody>
                <tr>
                  <td>country code</td>
                  <td>
                    <code>{v.cca2}</code> , <code>{v.cca3}</code> ,{" "}
                    <code>{v.ccn3}</code> , <code>{v.cioc}</code>
                  </td>
                </tr>
                <tr>
                  <td>continents</td>
                  <td>{v.continents}</td>
                </tr>
                <tr>
                  <td>languages</td>
                  <td>{Object.values(v.languages).join(", ")}</td>
                </tr>
                <tr>
                  <td>population</td>
                  <td>{v.population}</td>
                </tr>
                <tr>
                  <td>subregion</td>
                  <td>{v.subregion}</td>
                </tr>
                <tr>
                  <td>timezone</td>
                  <td>
                    {v.timezones.map((val) => (
                      <span className="timezone">{val}</span>
                    ))}
                  </td>
                </tr>
                <tr>
                  <td>currencies</td>
                  <td>
                    {Object.values(v.currencies).map((val) => (
                      <span>
                        {val.name} - {val.symbol}
                      </span>
                    ))}
                  </td>
                </tr>
                <tr>
                  <td>dailing code</td>
                  <td>
                    {v.idd.root} - {v.idd.suffixes}
                  </td>
                </tr>
                <tr>
                  <td>captial</td>
                  <td>{v.capital}</td>
                </tr>
              </tbody>
            </table>
          </div>
        ))}

        <button onClick={() => setpopup((v) => !v)}>
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>
    </div>
  );
};

export default ContryDetails;
