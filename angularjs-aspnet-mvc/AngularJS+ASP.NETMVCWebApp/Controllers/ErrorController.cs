using System.Web.Mvc;

namespace App.Web1.Controllers
{
	public class ErrorController : Controller
	{
		// どのルートにも一致しないURLを受ける
		public ActionResult NotFound(string ajax = "false")
		{
			if (ajax == "true")
			{
				// UI Routerがテンプレートとして取得するため、200で返す
				return PartialView();
			}

			Response.StatusCode = 404;
			Response.TrySkipIisCustomErrors = true;
			return View("~/Views/Home/None.cshtml");
		}
	}
}
