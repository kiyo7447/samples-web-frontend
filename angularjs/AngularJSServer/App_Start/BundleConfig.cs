using System.Web.Optimization;

namespace AngularJSAndTypeScriptServer
{
	public class BundleConfig
	{
		// 同梱の圧縮機能（WebGrease）は、CSS変数やES2015以降の構文に対応していない。
		// そのため、StyleBundleとScriptBundleは使わず、圧縮済みのファイルをBundleでまとめる
		public static void RegisterBundles(BundleCollection bundles)
		{
			bundles.Add(new Bundle("~/bundles/jquery").Include(
						"~/Scripts/jquery-{version}.js"));

			bundles.Add(new Bundle("~/bundles/jqueryval").Include(
						"~/Scripts/jquery.validate.min.js",
						"~/Scripts/jquery.validate.unobtrusive.min.js"));

			bundles.Add(new Bundle("~/bundles/bootstrap").Include(
					  "~/Scripts/bootstrap.bundle.min.js"));

			bundles.Add(new Bundle("~/Content/css").Include(
					  "~/Content/bootstrap.min.css",
					  "~/Content/site.css"));
		}
	}
}
