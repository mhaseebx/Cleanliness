import React from 'react'
import background from '../../public/background.jpg'
import SecondFooter from './SecondFooter';

const interviews = [
    { id: 1, name: "Muhammad Ali", date: "2025-01-25", time: "10:00 AM" },
    { id: 2, name:  "Muhammad Ramish Zeb", date: "2025-01-26", time: "2:00 PM" },
    { id: 3, name: "Syed Muhammad Taqi", date: "2025-01-27", time: "11:00 AM" },
];

const UpcomingInterviews = () => {
    return (
        <>
            <div className='w-[100%]'>
                <img className='w-[100%] h-[100vh]' src={background} />
            </div>

            <div className="w-[100%] p-8 text-white min-h-screen absolute top-32">

                <div className='font-semibold text-4xl text-center'>
                    <h1>Interview Schedules</h1>
                </div>

                <div className='mt-10'>
                    <ul className="space-y-4" >
                        {interviews.map((interview) => (
                            <li
                                key={interview.id[2]}

                                className="border flex justify-center border-gray-300 rounded-lg p-4">
                                <h3 className="text-lg font-semibold ">
                                    {interview.name}
                                </h3>
                                <p className="text-sm ">Date: {interview.date}</p>
                                <p className="text-sm ">Time: {interview.time}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <SecondFooter />
        </>
    )
}

export default UpcomingInterviews