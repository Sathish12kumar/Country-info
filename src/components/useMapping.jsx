import React, { useState } from "react";

const useMapping = () => {
  const [contry, setContry] = useState([]);

  const getallcountry = () => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags,languages,cca2",
    )
      .then((res) => res.json())
      .then((dt) => setContry(dt))
      .catch((err) => console.log(err));
  };

  const getbyname = (name) => {
    fetch(`https://restcountries.com/v3.1/name/${name}`)
      .then((res) => res.json())
      .then((dt) => setContry(dt))
      .catch((err) => console.log(err));
  };

  const getbycode = (code) => {
    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then((res) => res.json())
      .then((dt) => setContry(dt))
      .catch((err) => console.log(err));
  };

  const getbycurrency = (currency) => {
    fetch(`https://restcountries.com/v3.1/currency/${currency}`)
      .then((res) => res.json())
      .then((dt) => setContry(dt))
      .catch((err) => console.log(err));
  };

  const getbylang = (lang) => {
    fetch(`https://restcountries.com/v3.1/lang/${lang}`)
      .then((res) => res.json())
      .then((dt) => setContry(dt))
      .catch((err) => console.log(err));
  };

  const getbycapital = (capital) => {
    fetch(`https://restcountries.com/v3.1/capital/${capital}`)
      .then((res) => res.json())
      .then((dt) => setContry(dt))
      .catch((err) => console.log(err));
  };

  const getbyregion = (region) => {
    fetch(`https://restcountries.com/v3.1/region/${region}`)
      .then((res) => res.json())
      .then((dt) => setContry(dt))
      .catch((err) => console.log(err));
  };

  return {
    getallcountry,
    getbyname,
    getbycode,
    getbycurrency,
    getbylang,
    getbycapital,
    getbyregion,
    contry,
  };
};

export default useMapping;
