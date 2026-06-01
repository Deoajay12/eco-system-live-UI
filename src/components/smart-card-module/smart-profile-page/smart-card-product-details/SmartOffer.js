import React, { useContext, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import CloseIcon from "@mui/icons-material/Close";
import { DialogContent, DialogTitle, FormHelperText, Grid, IconButton, TextField } from '@mui/material';
import apiService from '../../../../api/apiService';
import DataContext from '../../../../context/DataContext';

const SmartOffer = ({ onClose,handleOfferClosed }) => {
    const { setPageLoading } = useContext(DataContext);
    const { handleSubmit, control, reset, clearErrors, formState: { errors } } = useForm();
    const [store, setStore] = useState({ offer: '', description: '' });

    const onSubmit = (data) => {
        apiService("smartcard/offer/save", data, "post")
            .then((result) => {
                setPageLoading(false);
                if (result && result.data && result.data.responseStatus === "Success") {
                    setStore(data);
                    // handleOfferClosed()
                    reset();
                }
            })
            .catch((err) => { /* Handle Error */ });
    };

    const handleChange = (field) => (event) => {
        const { value } = event.target;
        setStore((prevState) => ({
            ...prevState,
            [field]: value
        }));
        clearErrors(field);
    };

    return (
        <div>
            <DialogTitle>
                View Offer
                <IconButton
                    aria-label="close"
                    onClick={onClose}
                    sx={{
                        position: "absolute",
                        right: 44,
                        top: 30,
                        backgroundColor: "red",
                        borderRadius: "50%",
                        color: "white",
                        padding: "1px",
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent className="m-0">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <div className="input_background mb-4">
                                <Controller
                                    name="offer"
                                    control={control}
                                    defaultValue=""
                                    rules={{ required: "Offer is required" }}
                                    render={({ field }) => (
                                        <TextField
                                            variant="outlined"
                                            label="Offer"
                                            placeholder="Please Enter Offer"
                                            fullWidth
                                            type="text"
                                            {...field}
                                            onChange={(e) => {
                                                handleChange('offer')(e);
                                                field.onChange(e); // Ensure react-hook-form updates its internal state
                                            }}
                                        />
                                    )}
                                />
                                <FormHelperText className="text-danger">
                                    {errors.offer && errors.offer.message}
                                </FormHelperText>
                            </div>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <div className="input_background mb-4">
                                <Controller
                                    name="description"
                                    control={control}
                                    defaultValue=""
                                    rules={{ required: "Description is required" }}
                                    render={({ field }) => (
                                        <TextField
                                            variant="outlined"
                                            label="Description"
                                            placeholder="Please Enter Description"
                                            fullWidth
                                            type="text"
                                            {...field}
                                            onChange={(e) => {
                                                handleChange('description')(e);
                                                field.onChange(e); // Ensure react-hook-form updates its internal state
                                            }}
                                        />
                                    )}
                                />
                                <FormHelperText className="text-danger">
                                    {errors.description && errors.description.message}
                                </FormHelperText>
                            </div>
                        </Grid>
                        <Grid item xs={12}>
                            <div className="input_background mb-4">
                                <h6>
                                    Preview: 
                                    <span style={{ color: 'blue' }}>{store.offer}</span> 
                                    {store.description}
                                </h6>
                            </div>
                        </Grid>
                    </Grid>
                    <div className="modal-smcrd-service text-center">
                        <button
                            className="product-button"
                            sx={{ textTransform: "none" }}
                            size="small"
                            type='submit'
                        >
                            Save Offer
                        </button>
                    </div>
                </form>
            </DialogContent>
        </div>
    );
}

export default SmartOffer;
