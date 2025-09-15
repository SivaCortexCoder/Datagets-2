import React from 'react'

const Footer = () => {
  return (
   <footer className="px-6 pt-8 md:px-16 mt-20 bg-blue-950 lg:px-36 w-full text-white">
            <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500 pb-10">
                <div className="md:max-w-96">
                   <h1 className='font-bold text-xl'>DATAGETS</h1>
                   
                </div>
                <div className="flex-1 flex items-start md:justify-end gap-7 md:gap-40">
                    <div>
                        <h2 className="font-semibold mb-5">Company</h2>
                        <ul className="text-sm space-y-2">
                            <li><a href="#">About</a></li>
                            <li><a href="#">Why DATAGETS</a></li>
                            <li><a href="#">Blog</a></li>
                           
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-semibold mb-5">Usecases</h2>
                        <ul className="text-sm space-y-2">
                            <li><a href="#">Personalization Engine</a></li>
                            <li><a href="#">CRM Automation</a></li>
                           
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-semibold mb-5">Connect</h2>
                        <ul className="text-sm space-y-2">
                            <li><a href="#">Info@datagets.ai</a></li>
                            <li><a href="#">www.datagets.ai</a></li>
                            <li><a href="#">Visit Our LinkedIn</a></li>
                            
                        </ul>
                    </div>
                </div>
            </div>
            <p className="pt-4 text-center text-sm pb-5">
                {new Date().getFullYear()} © Datagets.ai - All Right Reserved.
            </p>
        </footer>
  )
}

export default Footer