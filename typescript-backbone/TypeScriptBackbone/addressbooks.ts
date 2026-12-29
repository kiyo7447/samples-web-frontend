/*

HTML1300: ナビゲーションが発生しました。
ファイル: localhost:32921
Address.constructor1
	ModelCommon.constructor1
		ModelBase.constructor1

		Address.defaults
			ModelCommon.defaults
				ModelBase.defaults

		Address.initialize1
			ModelCommon.initialize1
				ModelBase.initialize1
				ModelBase.initialize2
			ModelCommon.initialize2
		Address.initialize2

		ModelBase.constructor2
	ModelCommon.constructor2

	model name:ddddddd
	model test:Address test data
	model testbase:ModelBase test data
	model testcommon:ModelCommon test data

Address.constructor2

 */
interface IValidationError {
	attr: string;
	message: string;
}

//backbone.localStorage.jsには型定義がないため、anyとして取り出す
const LocalStorage = (Backbone as any).LocalStorage;

class ModelBase extends Backbone.Model {

	defaults() {
		console.log("ModelBase.defaults");
		return {
			testbase: "ModelBase test data"
		};
	}

	//optionsには、コレクションから作るときのcollectionやvalidateが入る。親に渡さないと、保存や検証が正しく動かない
	constructor(attributes?: any, options?: any) {
		console.log("ModelBase.constructor1");
		super(attributes, options);
		console.log("ModelBase.constructor2");
	}

	initialize(model?: any) {
		console.log("ModelBase.initialize1");
		//
		console.log("ModelBase.initialize2");
	}

	baseMethod(msg: string): string {
		return msg + ":base ok";
	}


}


class ModelCommon extends ModelBase {
	defaults() {
		console.log("ModelCommon.defaults");
		return _.defaults({
			testcommon: "ModelCommon test data"
		}, _.result(ModelBase.prototype,"defaults"));
	}

	constructor(attributes?: any, options?: any) {
		console.log("ModelCommon.constructor1");
		super(attributes, options);
		console.log("ModelCommon.constructor2");
	}

	initialize(model?: any) {
		console.log("ModelCommon.initialize1");
		super.initialize(model);
		console.log("ModelCommon.initialize2");
	}

	commonMethod(msg: string): string {
		return msg + ":common ok";
	}
}


//Backbone.Modelを継承したAddressクラスを定義
class Address extends ModelCommon {
	//デフォルト値
	defaults() {
		console.log("Address.defaults");

		//親の値は使わない
		//return {
		//	name: "",
		//	test: "Address test data"
		//};

		//サイト通りにやったが継承はしない
		//http://tsmd.hateblo.jp/entry/2013/03/21/183311
		return _.defaults({
			name: "",
			test: "Address test data"
		}, _.result(ModelCommon.prototype, "defaults"));
	}

	//初期化
	constructor(attributes?: any, options?: any) {
		console.log("Address.constructor1");
		super(attributes, options);
		if (!this.get("name")) {
			this.set({ name: this.defaults().name });
		}

		console.log("model name:" + this.get("name"));
		console.log("model test:" + this.get("test"));
		console.log("model testbase:" + this.get("testbase"));
		console.log("model testcommon:" + this.get("testcommon"));

		console.log("Address.constructor2");
	}

	initialize(model?: any) {
		console.log("Address.initialize1");
		super.initialize(model);
		console.log("Address.initialize2");
	}

	
	//バリデーション
	//http://qiita.com/yuku_t/items/cdffdff4ddb74747be7e
	validate(attributes: any) {
		const errors: IValidationError[] = [];

		const name = attributes.name;
		if (!name || name === this.defaults().name) {
			//return "Error!";
			errors.push({ attr:"name", message:"入力値が空です。"});
		}
		
		if (errors.length) return errors;	
	}

}


//
class AddressCollection extends Backbone.Collection<Address>
{
	model = Address;
		
	//addressbook-sampleというキーでlocalStorageを使う
	localStorage = new LocalStorage("addressbook-sample");

}



const g_Addresses = new AddressCollection();

//エラーメッセージを表示する。空の配列を渡すと消える。
//#msgはAddressViewの要素（li）の外にあるため、this.$("#msg")では見つからず、$("#msg")で探す。
function showMessage(errors: IValidationError[]) {
	$("#msg").text(_.pluck(errors, "message").join(" "));
}

class AddressView extends Backbone.View<Address> {

	//declareを付けないと、super()が設定した値がundefinedで上書きされる（ES2022のクラスフィールド）
	declare model: Address;

	constructor(options?: any) {
		//Backbone.Viewは、コンストラクターの中で要素の作成とイベントの登録を行う。
		//super()より前にthisは使えないため、オプションとして渡す。
		super(_.extend({
			tagName: "li",
			events: {
				"dblclick label.name": "_rename",
				"click button.delete": "_clear"
			}
		}, options));

		//listenToで登録すると、remove()のときに自動で解除される
		this.listenTo(this.model, "change", this._render);
		this.listenTo(this.model, "destroy", this.remove);
		this.listenTo(this.model, "invalid", this._renderMessage);
	}


	_render() {
		//名前はtext()で入れる。HTMLとして解釈されないため、タグを入力されても安全
		const name = $('<label class="name"></label>').text(this.model.get("name"));
		const button = $('<button class="delete">Delete</button>');
		this.$el.empty().append(name).append(button);
		return this;
	}

	//検証に失敗したとき（invalidイベント）に呼ばれる
	_renderMessage(model: Address, errors: IValidationError[]) {
		showMessage(errors);
	}

	_rename() {
		const newName = window.prompt("新しい名前を入力してください。", this.model.get("name"));
		//キャンセルするとnullが返る
		if (newName === null) return;

		showMessage([]);
		//saveはvalidateを呼び、失敗すると保存せずにfalseを返す
		this.model.save({ name: newName });
	}

	_clear() {
		this.model.destroy();
	}
}

class AppView extends Backbone.View {

	input: JQuery;

	constructor(options?: any) {
		super(_.extend({
			el: "#app",
			events: {
				"keydown #new-address": "_keyDown",
				"click #delete-all": "_deleteAll"
			}
		}, options));
		this.input = this.$("#new-address");

		this.listenTo(g_Addresses, "add", this._add);
		this.listenTo(g_Addresses, "reset", this._addAll);
		this.listenTo(g_Addresses, "invalid", (_collection: AddressCollection, errors: IValidationError[]) => showMessage(errors));
		g_Addresses.fetch();


	}

	_add(address:Address) {
		const view: AddressView = new AddressView({ model: address });
		this.$("#list").append(view._render().el);
	}


	_addAll() {
		this.$("#list").empty();
		g_Addresses.each((address) => this._add(address));
	}

	_keyDown(e: JQuery.KeyDownEvent) {
		//日本語入力の確定に使ったEnterキーは無視する
		if (e.key === "Enter" && !e.originalEvent?.isComposing) {
			//Enterキーが押されたらモデルを追加する
			//createは既定では検証しないため、validateを指定する。失敗するとfalseを返す
			showMessage([]);
			if (g_Addresses.create({ name: this.input.val() }, { validate: true })) {
				this.input.val("");
			}
		}
	}

	_deleteAll() {
		//destroyするとコレクションからも消えるため、複製してから順に消す
		g_Addresses.toArray().forEach((address) => address.destroy());
	}
}

$(() => {

	new AppView();

});
