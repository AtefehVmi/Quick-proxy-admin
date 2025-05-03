import React from "react";
import Loader from "../Loader/Loader";

function ToggleButton({ checked, loading, onClick }) {
	return (
		<label className="relative flex items-center cursor-pointer">
			{loading && (
				<div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-black z-10">
					<Loader />
				</div>
			)}
			<input
				type="checkbox"
				className="sr-only peer"
				checked={checked}
				onChange={onClick}
			/>
			<div className="w-11 h-6 bg-gray-200 hover:bg-gray-300 peer-focus:outline-0 rounded-full peer transition-all ease-in-out duration-500 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primaryBlue hover:peer-checked:bg-primaryBlue"></div>
		</label>
	);
}

export default ToggleButton;
