import ContextApi from '@/ContextApi/context';
import React from 'react';

const GobalProvides = ({children}) => {
    return (
       <ContextApi>
        {children}
       </ContextApi>
    );
};

export default  GobalProvides;