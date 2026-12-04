import { Router } from "express";
import {
  activarCursoController,
  actualizarCursoController,
  inactivarCursoController,
  listarCursosController,
  obtenerCursoPorIdController,
  registrarCursoController,
} from "../controllers/cursos.controller.js";
import { autorizarRoles, verificarToken } from "../middlewares/auth.midleware.js";

const router = Router();

router.use(verificarToken);
router.get(
  "/listar",
  autorizarRoles("SUPER_ADMIN", "COORD_ACADEMICO", "COORD_ADMINISTRATIVO"),
  listarCursosController,
);
router.use(autorizarRoles("SUPER_ADMIN", "COORD_ACADEMICO"));
router.get("/listar/:id", obtenerCursoPorIdController);
router.post("/registrar", registrarCursoController);
router.patch("/actualizar/:id", actualizarCursoController);
router.patch("/activar/:id", activarCursoController);
router.patch("/inactivar/:id", inactivarCursoController);

export default router;