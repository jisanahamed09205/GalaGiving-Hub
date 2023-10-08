import { Link } from "react-router-dom";

const Cards = ({cardData}) => {
    // console.log(cardData);
    const {title,image,price,id,description,color} = cardData;
    return (
        // <div style={{backgroundColor:color}} className="card card-side bg-base-100 shadow-xl">
        //     <figure><img src={image} alt="Movie" /></figure>
        //     <div className="card-body">
        //         <h2 className="card-title">{title}</h2>
        //             {
        //                 description.length > 200 
        //                 ? <p>{description.slice(0,200)} <Link 
        //                     to={`/news/${id}`}
        //                     className="text-blue-600 font-semibold">Read more...</Link></p>
        //                 : <p>{description}</p>
        //             }
        //         <div className="card-actions justify-end">
        //             <button className="btn btn-primary">Watch</button>
        //         </div>
        //     </div>
        // </div>
        <div className="mb-10">
            <div style={{ backgroundColor: color }} className="card card-side shadow-xl h-[200px]">
                <figure><img className="h-[200px] w-[500px]" src={image} alt="Movie" /></figure>
                <div className="card-body">
                    <h2 className="font-bold">{title}</h2>
                    {
                        description.length > 90 
                        ? <p><small>
                            {description.slice(0,90)} <Link 
                            className="text-blue-600 font-semibold">
                                <div className="card-actions justify-end">
                                    <button className="btn btn-xs lg:btn-sm btn-primary">View Details</button>
                                </div>
                                </Link>
                            </small></p>
                        : <p><small>{description}</small></p>
                    }
                    {/* <div className="card-actions justify-start">
                        <button className="px-5 py-2 bg-success text-white rounded">View Details</button>
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default Cards;