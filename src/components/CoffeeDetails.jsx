import React from 'react';
import { Link, useLoaderData } from 'react-router';

const CoffeeDetails = () => {
    const singleCoffee = useLoaderData();
    return (
        <div className='w-300 mx-auto items-center justify-center flex h-screen'>
            <div className="card bg-base-100 w-150 shadow-sm ">
  <figure className='bg-base-200 p-5'>
    <img
      src={singleCoffee.photo}
      alt="Shoes" />
  </figure>
  <div className="card-body mt-4">
    <h2 className="card-title">
      {singleCoffee.name}
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <h3>{singleCoffee.supplier}</h3>
    <h3>{singleCoffee.quantity}</h3>
    <h3>{singleCoffee.test}</h3>
    <p>{singleCoffee.details}</p>
    <div className="card-actions ">
        <div className=" ">Price: {singleCoffee.price}</div>
        
        
        <div className="card-actions justify-end ">
      <Link to= {'/'}><div className="badge badge-outline cursor-pointer">Back</div></Link>
      <div className="badge badge-outline cursor-pointer">Buy Now</div>
    </div>
      
    </div>
  </div>
</div>
        </div>
    );
};

export default CoffeeDetails;
