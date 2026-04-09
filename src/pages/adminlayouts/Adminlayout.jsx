import React, { Children } from 'react'
import Sidebar from './Sidebar';

const Adminlayout = ({children}) => {
  return (
    <div>
        <div className='container admin-page my-5 border rounded-5'>
            <div className="row">
                <div className="col-md-3 my-4">
                    <Sidebar/>
                </div>
                <div className="col-md-9 border rounded-5 moredown">
                    {children}
                </div>
            </div>
        </div>
    </div>
  )
}

export default Adminlayout