import React from 'react';
import { DNA } from 'react-loader-spinner';

const loadingPage = () => {
    return (
      <div className='h-screen flex justify-center items-center'>
        <DNA
          visible={true}
          height="150"
          width="150"
          ariaLabel="dna-loading"
          wrapperStyle={{}}
          wrapperClass="dna-wrapper"
        ></DNA>
      </div>
    );
};

export default loadingPage;