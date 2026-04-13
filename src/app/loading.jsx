import React from 'react';
import { FidgetSpinner } from 'react-loader-spinner';

const HomePageLoding = () => {
    return (
      <div className="h-screen flex justify-center items-center">
       
        <FidgetSpinner
          visible={true}
          height="150"
          width="150"
          ariaLabel="fidget-spinner-loading"
          wrapperStyle={{}}
          wrapperClass="fidget-spinner-wrapper"
        />
        
      </div>
    );
};

export default HomePageLoding;