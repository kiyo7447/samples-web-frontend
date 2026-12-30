using System;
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

			return PartialOrShell(ajax, "~/");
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
			return PartialOrShell(ajax, "~/login");
		}

		/// <param name="canonicalPath">
		/// 1つの画面を複数のURL（/ と /home/index など）で開けるときの、UI Router（app.js）と同じURL。
		/// ほかのURLで開いたときは、ここへ移動する。移動しないと、UI Routerが該当なしと判断して404を表示する。
		/// </param>
		private ActionResult PartialOrShell(string ajax, string canonicalPath = null)
		{
			ViewBag.Ajax = ajax;
			if (ajax == "true")
			{
				return PartialView();
			}

			var path = Request.AppRelativeCurrentExecutionFilePath;
			if (canonicalPath != null && !string.Equals(path, canonicalPath, StringComparison.OrdinalIgnoreCase))
			{
				return Redirect(Url.Content(canonicalPath) + Request.Url.Query);
			}
			return View("None");
		}
	}
}
