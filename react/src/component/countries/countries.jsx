import React, { use } from 'react';

const countries = ({contriespromises}) => {
    const countries = use(contriespromises);
    console.log(countries);
    return (
        <div>
            
        </div>
    );
};

export default countries;