import { Autocomplete, Button, Checkbox, FormControlLabel, FormHelperText, Grid, Input, InputLabel, Radio, RadioGroup, TextField } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

function DynamicForm({ formFields }) {
    const [formData, setFormData] = useState({});
    const initialValues = formFields.reduce((acc, field) => {
        acc[field.name] = field.fieldType === 'multiselect-autocomplete' ? [] : '';
        return acc;
    }, {});
    const { handleSubmit, control, setValue, watch, setError, clearErrors, formState: { errors }, } = useForm({ values: formData });

    const [values, setValues] = useState();
    const handleChange = (event) => {
        const { name, value } = event.target;
        setValues({
            ...values,
            [name]: value
        });
    };
    const [selectedAuto, setSelectedAuto] = useState([])
    const handleSelectType = (value, field, multiple) => {
        if (multiple === true) {
            setSelectedAuto(value)
        }

        setValue(field, value)
        clearErrors(field)
    }
    const handleSelectMultipleType = (value, field) => {
        setValue(field, value)
        clearErrors(field)
    }
    const onSubmit = (data) => {
        console.log('Form Data:', data);
    };
    const onError = (event) => {
        console.log('error Data:', event);
    }
    const renderField = (data) => {
        switch (data.fieldType) {
            case 'text':
            case 'password':
            case 'email':
                return (
                    <Grid item xs={data.grid} key={data.label}>
                        <Controller
                            name={data.name}
                            control={control}
                            defaultValue=""
                            rules={{ required: data.required }}
                            render={({ field }) => (
                                <TextField
                                    variant="outlined"
                                    label={data.label}
                                    placeholder={data.placeholder}
                                    fullWidth
                                    type={data.fieldType}
                                    {...field}
                                />
                            )}
                        />
                        <FormHelperText className="text-danger">
                            {errors[data.name] && data.errorMessage}
                        </FormHelperText>
                    </Grid>
                );
            case 'checkbox':
                return (
                    <Grid item xs={data.grid} key={data.label}>
                        <Controller
                            name={data.name}
                            control={control}
                            defaultValue=""
                            rules={{ required: data.required }}
                            render={({ field }) => (
                                <FormControlLabel
                                    {...field}
                                    label={data.label}
                                    control={
                                        <Checkbox value={field.value} checked={field.value} />
                                    }
                                />
                            )}
                        />
                        <FormHelperText className="text-danger">
                            {errors[data.name] && data.errorMessage}
                        </FormHelperText>
                    </Grid>
                );
            case 'radio':
                return (
                    <Grid item xs={data.grid} key={data.label}>
                        <Controller
                            name={data.name}
                            control={control}
                            defaultValue=""
                            rules={{ required: data.required }}
                            render={({ field }) => (
                                <RadioGroup
                                    {...field}
                                >
                                    <span className='d-flex'>
                                        {data.options.map(option => (
                                            <>
                                                <FormControlLabel value={option.value} control={<Radio />} label={option.label} />
                                            </>
                                        ))
                                        }
                                    </span>
                                </RadioGroup>
                            )}
                        />
                        <FormHelperText className="text-danger">
                            {errors[data.name] && data.errorMessage}
                        </FormHelperText>
                    </Grid>
                );
            case 'autocomplete':
                return (
                    <Grid item xs={data.grid} key={data.label}>
                        <Controller
                            name={data.name}
                            control={control}
                            defaultValue=""
                            rules={{ required: data.required }}
                            render={({ field: { onChange, value }, fieldState: { error } }) => (
                                <Autocomplete
                                    multiple={data.multiple}
                                    options={data.options}
                                    getOptionLabel={(option) => option.title}
                                    defaultValue={[]}
                                    value={value || []}
                                    onChange={(event, newValue) => onChange(newValue)}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label={data.label}
                                            placeholder={data.placeholder}
                                            error={!!error}
                                            helperText={error ? 'This field is required' : ''}
                                        />
                                    )}
                                    fullWidth
                                    margin="normal"
                                />
                            )}
                        />
                        <FormHelperText className="text-danger">
                            {errors[data.name] && data.errorMessage}
                        </FormHelperText>
                    </Grid>
                );
            case 'file':
                return (
                    <Controller
                        key={data.name}
                        name={data.name}
                        control={control}
                        rules={{ required: data.validation === 'required' }}
                        render={({ field: { onChange }, fieldState: { error } }) => (
                            <>
                                <InputLabel htmlFor={data.name} margin="normal">{data.label}</InputLabel>
                                <Input
                                    id={data.name}
                                    type="file"
                                    onChange={e => {
                                        const files = e.target.files;
                                        setValue(data.name, files.length > 0 ? files[0] : null);
                                    }}
                                    error={!!error}
                                    fullWidth
                                    margin="normal"
                                    inputProps={{
                                        accept: "image/*"
                                    }}
                                />
                                {error && <p>This field is required</p>}
                            </>
                        )}
                    />
                );
            case 'submit':
                return (
                    <Grid item xs={data.grid} key={data.value}>
                        <Button variant="contained" type="submit">{data.value}</Button>
                    </Grid>
                );
            default:
                return null;
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit, onError)}>
            <Grid container spacing={1}>
                {formFields.map(renderField)}
                <Grid item lg={12} md={6} sm={6} xs={6}>

                </Grid>
            </Grid>

        </form>
    );
}

export default DynamicForm;