import React from 'react';
import { IoMdEye } from "react-icons/io";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline, MdOutlineDelete } from "react-icons/md";
import Swal from 'sweetalert2';
import { Link } from 'react-router';

const CoffeeCard = ({ coffee, coffees, setCoffees }) => {
    const { _id } = coffee;

    const handleDelete = (_id) => {
        console.log(_id);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                fetch(`http://localhost:2000/coffees/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => { 
                        if (data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Item has been deleted.",
                                icon: "success"
                            });

                            const remaining = coffees.filter(cof => cof._id !== _id);
                            setCoffees(remaining);
                        }
                    })

            }
        });
    }
    return (
        <div className=''>

            <div className="card card-side bg-base-200 shadow-sm">
                <figure>
                    <img className='py-5' src={coffee.photo} alt="Movie" />
                </figure>
                <div className="card-body flex  flex-row items-center gap-3 justify-between">
                    <div>
                        <p> <span className='font-bold'>Name:</span> {coffee.name}</p>
                        <p> <span className='font-bold'>Test:</span> {coffee.test}</p>
                        <p> <span className='font-bold'>Price:</span> {coffee.price}</p>
                    </div>

                    <div className="join join-vertical gap-2">
                        <Link to= {`/coffee/${_id}`}>
                        <button className="btn bg-amber-600 join-item"><IoMdEye /></button>
                        </Link>
                        <Link to={`/updateCoffee/${_id}`}>
                        <button className="btn bg-gray-300 join-item"><CiEdit /></button>
                        </Link>
                        <button onClick={() => handleDelete(_id)} className="btn bg-red-400 join-item"><MdOutlineDelete /></button>
                    </div>



                </div>
            </div>

        </div>
    );
};

export default CoffeeCard;