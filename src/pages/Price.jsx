import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function Price(props) {
  const apiKey = "98e3fb1f"; // Using key from the previous lab
  const params = useParams();
  const symbol = params.symbol

  const url = `http://rest-sandbox.coinapi.io/v1/exchangerate/${symbol}/USD?apikey=${apiKey}`;

  const [coin, setCoin] = useState(null);
    const getCoin = async () => {
    try {
      const response = await fetch(url);
      const data = await response.json();
      setCoin(data);
    } catch (e) {
    console.error(e);
    }
    };

  useEffect(() => {
   getCoin();
  }, [symbol]);

  // Loading and Loaded states to handle the async data
  const loaded = () => {
    return (                    
    <div>
      <h1>
        {coin.asset_id_base}/{coin.asset_id_quote}
        </h1>
      <h2>{coin.rate}</h2>
    </div>
  );
  };

  const loading = () => {
    return <h1>Loading...</h1>;
  };

  return coin && coin.rate ? loaded() : loading();
}