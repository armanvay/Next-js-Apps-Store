import { IntalledAppsContext } from '@/ContextApi/context';
import React, { useContext } from 'react';





const DeleteBtn = ({app}) => {

    const { ins, setIns } = useContext(IntalledAppsContext);
    
    
    const handelUninstall=(app)=>{
        const deletApps =ins.filter(apps =>apps.id != app.id)
        setIns(deletApps)
    
    }
    return (
      <div>
        <button
          onClick={() => handelUninstall(app)}
          className="bg-[#00D991] hover:bg-[#00c282] text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Uninstall
        </button>
      </div>
    );
};

export default DeleteBtn;