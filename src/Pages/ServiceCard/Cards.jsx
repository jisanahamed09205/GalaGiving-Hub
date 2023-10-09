import { Link } from "react-router-dom";

const Cards = ({cardData}) => {
    // console.log(cardData);
    const {title,image,price,id,description,color} = cardData || {};
    return (
        <div className="mb-10">
            <div style={{ backgroundColor: color }} className="card card-side shadow-xl h-[200px]">
                <figure><img className="h-[200px] w-[500px]" src={image} alt="Movie" /></figure>
                <div className="card-body">
                    <h2 className="font-bold">{title}</h2>
                    {
                        description.length > 90 
                        ? <p><small>
                            {description.slice(0,90)} <Link 
                            to={`/viewDetails/${cardData.id}`}
                            className="text-blue-600 font-semibold">
                                <div className="card-actions justify-end">
                                    <button className="btn btn-xs lg:btn-sm btn-primary">View Details</button>
                                </div>
                                </Link>
                            </small></p>
                        : <p><small>{description}</small></p>
                    }
                </div>
            </div>
        </div>
    );
};

export default Cards;