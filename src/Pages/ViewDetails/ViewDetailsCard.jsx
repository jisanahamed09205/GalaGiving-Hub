
const ViewDetailsCard = ({details}) => {

    const {title,image,price,id,description,color} = details || {};


    return (
        <div>
            <div className="image_wrapper hero h-96 md:min-h-screen" style={{backgroundImage:`url(${image})`}}>
            </div>
            <div className=" mt-14 flex justify-evenly items-center">
                
                <h1 className=" text-2xl md:text-5xl font-bold">{title}</h1>
                <button className="btn btn-primary normal-case text-white border-none">Donate : {price}</button>
            </div>
            <p className="mt-6 mb-32">{description}</p>
        </div>
    );
};

export default ViewDetailsCard;