using System.Diagnostics;
using System.Web.Mvc;

namespace App.Web1.Controllers
{
	/// <summary>
	/// ajax=trueのときは画面の部品だけを返し、それ以外（URLを直接開いたとき）は
	/// 外枠（None.cshtml）を返す。外枠の中身は、UI Routerがajax=trueで取得する。
	/// </summary>
	public class HomeController : Controller
	{
		// GET: Home
		public ActionResult Index(string ajax = "false")
		{
			var cookie = Request.Cookies["home-cookie"];
			if (cookie != null)
			{
				Debug.WriteLine($"homeValue={cookie.Value}");
			}

			return PartialOrShell(ajax);
		}

		public ActionResult About(string ajax = "false", string param = "")
		{
			ViewBag.Param = param;
			return PartialOrShell(ajax);
		}

		public ActionResult Contacts(string ajax = "false")
		{
			return PartialOrShell(ajax);
		}

		// GET: /login
		public ActionResult Login(string ajax = "false")
		{
			return PartialOrShell(ajax);
		}

		private ActionResult PartialOrShell(string ajax)
		{
			ViewBag.Ajax = ajax;
			if (ajax == "true")
			{
				return PartialView();
			}
			return View("None");
		}
	}
}
