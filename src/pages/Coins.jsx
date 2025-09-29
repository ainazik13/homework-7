import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function Coins() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["coins"],
        queryFn: () => axios.get("https://api.coingecko.com/api/v3/coins/markets", {
            params: { vs_currency: "usd", order: "market_cap_desc", per_page: 10, page: 1 }
        }).then(r => r.data),
    });

    if (isLoading) return <p>Загрузка...</p>;
    if (error) return <p>Ошибка</p>;

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}>
            <h2>Top 10 Coins</h2>
            {data.map(coin => (
                <div key={coin.id} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <img src={coin.image} alt={coin.name} width="30" />
                    <span>{coin.name} ({coin.symbol.toUpperCase()}) — ${coin.current_price}</span>
                </div>
            ))}
        </div>
    );
}
