import {
  Autocomplete,
  Button,
  Checkbox,
  FormHelperText,
  Grid,
  TextField,
} from "@mui/material";
import React, { useContext, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import notifyService from "../../../api/notifySerivce";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import DataContext from "../../../context/DataContext";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
const AttachmentAdd = ({
  setOpenAttachModal,
  listApi,
  projectId,
  targetAchieved,
}) => {
  const [searchInputValue, setSearchInputValue] = useState("");
  const [page, setPage] = useState(1);
  const [projectData, setProjectData] = useState([]);
  const { setPageLoading, VisuallyHiddenInput } = useContext(DataContext);
  const onSubmit = (data) => {
    setPageLoading(true);
    console.log(data);
    const payload = {
      ...data,
      projectId: projectId,
      targetAchieved: targetAchieved,
    };
    apiService("project/save", payload, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.responseStatus === "Success") {
          backBtn();
          listApi();
          notifyService("success", `Successfully Saved`);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const onError = (event) => {
    console.log("error Data:", event);
    notifyService(
      "danger",
      "Submit Failed",
      "Please check the mandatory fields"
    );
  };
  const backBtn = () => {
    reset();
    setOpenAttachModal(false);
  };
  const handleAttachmentModal = () => {
    reset();
    setOpenAttachModal(false);
  };
  const {
    fields: photosFields,
    append: photosAppend,
    remove: photosRemove,
  } = useFieldArray({
    control,
    name: "attachments",
  });
  const addPhotoDetails = () => {
    photosAppend({
      id: 0,
      file: "",
      fileName: "",
      imageURL: "",
    });
  };
  let logoselecetdFile = "";
  const handleFileUpload = (
    event,
    filekey,
    fileName,
    fileURL,
    arrayName,
    index
  ) => {
    let logoselecetdFile = "";
    if (event !== null) {
      logoselecetdFile = event.target?.files ? event.target.files[0] : event;
      if (logoselecetdFile) {
        const reader = new FileReader();
        const [imgType, imgExt] = logoselecetdFile.type.split("/");
        if (["pdf"].includes(imgExt)) {
          reader.readAsDataURL(logoselecetdFile);
          reader.onload = () => {
            const imageDataURL = reader.result;
            const imageData = imageDataURL.split(",")[1];
            const imgName = logoselecetdFile.name;
            setValue(`${arrayName}.${index}.${filekey}`, imageData);
            setValue(`${arrayName}.${index}.${fileName}`, imgName);
            setValue(`${arrayName}.${index}.${fileURL}`, imageDataURL);
            clearErrors(filekey);
            clearErrors(fileName);
            clearErrors(fileURL);
            clearErrors(`attachments.${index}.imageURL`);
            addPhotoDetails();
          };
        } else {
          notifyService(
            "danger",
            "File Format Invalid",
            "Please check your file format"
          );
        }
      }
    }
  };
  const deletePhotos = (index) => {
    var id = getValues(`attachments.${index}.id`);
    if (id !== 0 && id !== undefined) {
      apiService(`/milestone/attachement/remove?id=${id}`, "", "delete")
        .then((result) => {
          if (result && result.data) {
            photosRemove(index);
          }
        })
        .catch((err) => {});
    } else {
      photosRemove(index);
    }
  };
  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm();
  return (
    <Grid>
      <Grid>
        <div className="container" style={{ padding: "20px" }}>
          <p className="font-color-black text-center">Add Attachments</p>
          <form
            className="signin-form"
            onSubmit={handleSubmit(onSubmit, onError)}
          >
            <Grid xs={12}>
              {" "}
              <div className="input_background">
                <div className="d-flex">
                  {photosFields.map((field, index) => (
                    <div key={index}>
                      {index < 5 && (
                        <Controller
                          name={`attachments.${index}.imageURL`}
                          control={control}
                          defaultValue=""
                          rules={{
                            required:
                              index === 0
                                ? !getValues("attachments.0.imageURL")
                                : false,
                          }}
                          render={({ field }) => (
                            <>
                              <Button
                                {...field}
                                fullWidth
                                className="imgupload_div"
                                component="label"
                                size="small"
                                onChange={(e) =>
                                  handleFileUpload(
                                    e,
                                    "file",
                                    "fileName",
                                    "imageURL",
                                    "attachments",
                                    index
                                  )
                                }
                              >
                                {getValues(`attachments.${index}.imageURL`) ? (
                                  <div className="">
                                    <img
                                      src={getValues(
                                        `attachments.${index}.imageURL`
                                      )}
                                      className="vehicle_logo"
                                      alt={`attachments.${index}.fileName`}
                                      style={{
                                        width: "67px",
                                        height: "67px",
                                        objectFit: "contain",
                                        border: "1px solid gainsboro",
                                        borderRadius: "5px",
                                      }}
                                    />
                                  </div>
                                ) : (
                                  <div className="disPhotos">
                                    <VisuallyHiddenInput type="file" />
                                    <img
                                      src="/images/Attachment.png"
                                      className="no_logo"
                                      alt={`attachments.${index}.fileName`}
                                      style={{
                                        width: "67px",
                                        objectFit: "contain",
                                      }}
                                    />
                                  </div>
                                )}
                              </Button>
                              {getValues(`attachments.${index}.imageURL`) && (
                                <div className="text-center">
                                  <DeleteForeverIcon
                                    color="error"
                                    onClick={() => deletePhotos(index)}
                                  />
                                </div>
                              )}
                              {/* Error message display */}
                              {errors.attachments &&
                                errors.attachments[index]?.imageURL && (
                                  <FormHelperText error>
                                    {errors.attachments[index].imageURL
                                      .message || "Attachments is required."}
                                  </FormHelperText>
                                )}
                            </>
                          )}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Grid>
            <Grid
              container
              justifyContent="center"
              spacing={2}
              sx={{ marginTop: "20px" }}
            >
              <div className="text-center">
                <Button
                  className="discard-btn"
                  onClick={() => handleAttachmentModal()}
                >
                  Discard
                </Button>
                <Button type="submit" className="publish-button">
                  Save
                </Button>
              </div>
            </Grid>
          </form>
        </div>
      </Grid>
    </Grid>
  );
};
export default AttachmentAdd;
