import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export const Details = () => {

  const [makeupDetails, setmakeupDetails] = useState({});
  const param = useParams() 

  useEffect(() => {
    fetch('https://dummyjson.com/products/'+param.id)
.then(res => res.json())
.then(res => setmakeupDetails(res));
  }, [param.id]);
  
  return (
    <>
      <div>
        {/* Main Container */}
        <div className="container details-container my-5">
          <div className="column d-flex">
            {/* Recipe Image */}
             <span>
            <div className="col-md-8">
             <img
                src={makeupDetails.thumbnail}
                className="img-fluid details"
                alt={makeupDetails.title}
              />
            </div>
              </span>
            {/* Recipe Info */}
            <div className="col-md-4">
              <h2>{makeupDetails.title}</h2>
                      
              {/* Instructions */}
              <ol className="list-group list-group-numbered">
                <li className="list-group-item">
                  {makeupDetails.category}
                </li>
              </ol>
              <ol className="list-group list-group-numbered">
                <li className="list-group-item">
                  {makeupDetails.price}
                </li>
              </ol>
          </div>
          </div>
        
        </div>
      </div>
    </>
  );
};
