import { Box } from '@mui/material';
import React, { useState } from 'react'
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import Updatematrix from './admin-matrix/updatematrix';
import MapList from './admin-map/maplist';

const HomePageLayout = () => {
    const [value, setValue] = useState('1');

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    return (
        <Box sx={{ marginTop: '10px' }}>
            <Box sx={{ width: '100%' }}>
                <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <TabList onChange={handleChange} aria-label="lab API tabs example" >
                        <Tab label="Matrix" value="1" sx={{
                                '&.Mui-selected': {
                                    background: 'none !important',
                                    color: '#000 !important',
                                    borderRadius: '0px !important',
                                    borderBottom: '3px solid #083fb2 !important',
                                },
                            }} />
                           <Tab label="Map" value="2" sx={{
                                '&.Mui-selected': {
                                    background: 'none !important',
                                    color: '#000 !important',
                                    borderRadius: '0px !important',
                                    borderBottom: '3px solid #083fb2 !important',
                                },
                            }} />
                        </TabList>
                    </Box>
                     <TabPanel value="1"><Updatematrix /></TabPanel>
                    <TabPanel value="2"><MapList /></TabPanel>
                </TabContext>
            </Box>
        </Box>
    )
}

export default HomePageLayout
