import React from 'react'
import StatCard from './StatCard'
import { FaStar, FaChartBar } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { BiStoreAlt } from "react-icons/bi";

const AllStats = ({storesData, usersData}) => {
    return (
        <div className='flex gap-2 flex-wrap justify-between'>
            {/* Dynamically display the total number of stores */}
            <StatCard title={'Total Stores'} count={storesData.length} discreption={'Registered on platform'} icon={<BiStoreAlt />} />
             {/* Dynamically display the total number of users */}
            <StatCard title={'Active Users'} count={usersData.length} discreption={'Who have rated stores'} icon={<FiUsers />} />
            <StatCard title={'Total Ratings'} count={'28'} discreption={'Submitted by users'} icon={<FaStar />} />
            <StatCard title={'Avg. Rating'} count={'28'} discreption={'Platform average'} icon={<FaChartBar />} />
        </div>
    )
}

export default AllStats