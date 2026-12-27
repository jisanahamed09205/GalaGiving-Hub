import Swal from 'sweetalert2'
export const ask=async(title,button)=>(await Swal.fire({title,icon:'question',showCancelButton:true,confirmButtonText:button,confirmButtonColor:'#0d4a3c',background:'var(--card)',color:'var(--ink)'})).isConfirmed
