import React from 'react';
import CompanyTable from '../components/CompanyTable';
import { COMPANIES } from '../data/mockData';

const CompanyList = () => {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Listed Companies</h1>
                <p className="text-muted mt-1">Browse and search all available stocks</p>
            </div>

            <CompanyTable companies={COMPANIES} />
        </div>
    );
};

export default CompanyList;
