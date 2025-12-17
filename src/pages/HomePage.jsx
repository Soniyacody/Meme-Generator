import React, { useEffect, useState } from "react";
import { getAllMemes } from "../api/memes";
import MemeCard from "../components/Card";
const HomePage = () => {
    const [data, SetData] = useState([]);
    useEffect(() => {
        getAllMemes().then(memes => SetData(memes.data.memes));
    }, [])
    return (
        <div className="row">
            {
                data.map((el) => (
                    <MemeCard img={el.url} title={el.name} />
                ))
            }
        </div>
    );
}
export default HomePage;