const ingresos = [
  new Ingreso("Salario", 20000),
  new Ingreso("Venta coche", 50000),
];

const egresos = [
  new Egreso("Renta departamento", 4500),
  new Egreso("Ropa", 800),
];

const totalIngresos = () => {
  let totalIngreso = 0;
  for (let ingreso of ingresos) {
    totalIngreso += ingreso.valor;
  }
  return totalIngreso;
};

const totalEgresos = () => {
  let totalEgreso = 0;
  for (let egreso of egresos) {
    totalEgreso += egreso.valor;
  }
  return totalEgreso;
};

const formatoMoneda = (valor) => {
  return valor.toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
  });
};

const formatoPorcentaje = (valor) => {
  return valor.toLocaleString("es-MX", {
    style: "percent",
    minimumFractionDigits: 2,
  });
};

const cargarCabecero = () => {
  let presupuesto = totalIngresos() - totalEgresos();
  let porcentajeEgreso = totalEgresos() / totalIngresos();

  console.log("Presupuesto:", formatoMoneda(presupuesto));
  console.log("Porcentaje:", formatoPorcentaje(porcentajeEgreso));
  console.log("Ingresos:", formatoMoneda(totalIngresos()));
  console.log("Egresos:", formatoMoneda(totalEgresos()));
};

cargarCabecero();
