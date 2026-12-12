CREATE TABLE `personal` (
  `codigo` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `edad` int(11) NOT NULL,
  `ciudad` varchar(50) DEFAULT NULL,
  `telefono` varchar(10) NOT NULL,
  `sexo` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL,
  `fecha_de_nacimiento` varchar(50) NOT NULL,
  `salario` int(11) NOT NULL,
  `profesion` varchar(50) NOT NULL,
  PRIMARY KEY (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;