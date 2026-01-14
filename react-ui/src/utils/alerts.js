import Swal from "sweetalert2";

export const successAlert = (msg) => {
  Swal.fire({
    icon: "success",
    title: "Success",
    text: msg,
    timer: 2000,
    showConfirmButton: false,
  });
};

export const errorAlert = (msg) => {
  Swal.fire({
    icon: "error",
    title: "Oops!",
    text: msg,
    confirmButtonColor: "#d33",
  });
};

export const warningAlert = (msg) => {
  Swal.fire({
    icon: "warning",
    title: "Warning",
    text: msg,
    confirmButtonColor: "#fbc02d",
  });
};
