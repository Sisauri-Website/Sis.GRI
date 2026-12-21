document.addEventListener("DOMContentLoaded", () => {
  const products = [
    // ================= ყავის ნაზავები =================
    {
      name: "სისაური ბლენდი",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      tag: "ნაზი & მსუბუქი",
      description:
        "ერთ-ერთი ყველაზე მოთხოვნადი და მომხმარებლების მუდმივი ფავორიტი ყავა. ხასიათდება ნაზი, მსუბუქი გემოებით. დღის ნებისმიერ მონაკვეთში შესაძლებელია მისი თავისუფლად მირთმევა. ბრაზილიური და ველური ინდონეზიური (კანეფორას) მარცვლების იდეალური ნაზავი; ძალიან გემრიელია როგორც თურქული, ასევე სხვა ტიპის მომზადების წესებისთვის.",
    },
    {
      name: "ექსტრა ბლენდი",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      tag: "მაღალი კოფეინი",
      description:
        "ძალიან არომატული ყავა მკვეთრი, ინტენსიური გემოებით. მაღალი კოფეინის მოყვარულთათვის ერთ-ერთი საუკეთესო არჩევანია. ბრაზილიური, კოლუმბიური და ველური ინდონეზიური (კანეფორას) მარცვლების საუცხოო ნაზავი — კანეფორა მატებს კოფეინის მაღალ დონეს, ხოლო კოლუმბიური მარცვალი სიმსუყით და ქაფიანობით ამდიდრებს.",
    },
    {
      name: "თურქული ნაზავი",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      tag: "საშუალო სიძლიერე",
      description:
        "აღმოსავლური სტილის მოდუღებისათვის ერთ-ერთი საუკეთესოა. კოლუმბიური და ბრაზილიური ყავების ნაერთი აბალანსებს ერთმანეთს — საშუალო სიძლიერის, არომატული, ქაფიანი და კლასიკური ყავა.",
    },
    {
      name: "საფირმო ბლენდი (კენია & იავა)",
      type: "coffee",
      category: "blend",
      categoryLabel: "საფირმო ნაზავი",
      tag: "ოქროს მარცვლები",
      description:
        "კენიასა და იავას მარცვლების (ოქროს მარცვლების) ნაზავი. არომატული, ქაფიანი, მაღალი კოფეინის შემცველობის ყავაა. აფრიკული მარცვლის მდიდარი და ინდონეზიური მარცვლის ეგზოტიკური გემოები მდიდრულ, ცინცხალ გემოებს წინ წევს.",
    },
    {
      name: "საფირმო ბლენდი სისაური",
      type: "coffee",
      category: "blend",
      categoryLabel: "საფირმო ნაზავი",
      tag: "გამორჩეული",
      description:
        "ჩვენი საფირმო და გამორჩეული ნაზავი, რომელიც აერთიანებს კლასიკური და არაკლასიკური გემოს მქონე მარცვლებს. საუცხოო არომატის მქონე ნაზავს მომხმარებლები სწორედ მაშინ ირჩევენ, როდესაც რაიმე ახლის, განსხვავებულისა და გამორჩეულის დაგემოვნება სურთ.",
    },
    {
      name: "მოკა იავა",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      tag: "ეგზოტიკური",
      description:
        "ეთიოპიისა და იავას (ოქროს მარცვლების) ნაზავი — პირველი ყავების ნაზავი, რაც შექმნილა. ეგზოტიკური, საოცარი არომატების ყავაა და გურმანების მუდმივი ფავორიტი.",
    },
    {
      name: "იტალიური ბლენდი",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      tag: "მაღალი ინტენსივობა",
      description:
        "იტალიური სტილის კლასიკური, სქელი ტანის, არომატული ყავა. გამოირჩევა ინტენსიური, მკვეთრი და კომპლექსური გემოებით. ხშირად იყენებენ სხვადასხვა ალტერნატიული მომზადების წესებისთვის.",
    },
    {
      name: "ფრანგული ბლენდი",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      tag: "მსუბუქი & ნაზი",
      description:
        "დახვეწილი ქალბატონების სახელითაა ცნობილი. მსუბუქი, ნაზი და დაბალანსებული არომატების ნაზავია. ძალიან უხდება სხვადასხვა ყავების დანამატები (მაგ: გვატემალა, ელ პუმა, იავა, არომატულები). საშუალო ინტენსივობა.",
    },
    {
      name: "ამერიკული ბლენდი",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      tag: "დაბალანსებული",
      description:
        "არომატული, გემრიელი, ნაზად მისართმევი ყავა საშუალოზე მაღალი კოფეინით, თუმცა არაა შემაწუხებელი და საკმაოდ დაბალანსებულია. ცენტრალური ამერიკის ყავების ნაზავია; უხდება კოლუმბიის, ტარაზუს და ნიკარაგუას დანამატები.",
    },
    {
      name: "გურმეტი (Espresso Blend)",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      tag: "ესპრესო & აპარატი",
      description:
        "არომატული, ინტენსიური და სქელი ტანის ყავა. ცენტრალური ამერიკის და ინდონეზიური ყავების იდეალური ნაზავი. ხშირად „გამოსაფხიზლებელ“ ყავადაც მოიხსენიებენ. ერთ-ერთი საუკეთესოა აპარატის ყავებისთვის და ასევე საოცარია თურქული წესით მომზადებულ ყავაში.",
    },
    {
      name: "ესპრესო ნაზავი",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      tag: "ძალიან ინტენსიური",
      description:
        "სისაურის ქსელში ერთ-ერთი ყველაზე ძლიერი და ინტენსიური, სქელი ტანის ყავა. მაღალი კოფეინის მოყვარული მომხმარებლების ფავორიტია. იყენებენ როგორც აპარატის ყავად (მოკა, ესპრესო, ფილტრი), ასევე თურქული წესით.",
    },
    {
      name: "კლასიკური ნაზავი",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      tag: "კლასიკური",
      description:
        "დაბალანსებული, მსუბუქი არომატებისა და სქელი კრემას მქონე ყავა. ცენტრალური ამერიკის ყავების ნაზავია. ძალიან უხდება არომატული ყავების დანამატი. საშუალო ინტენსივობა.",
    },

    // ================= მონო-ყავები (ქვეყნები) =================
    {
      name: "ბრაზილია",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "დაბალი კოფეინი",
      description:
        "მსუბუქად მისართმევი, რბილი ყავა. ჩვენს ასორტიმენტში ყველაზე ნაკლები კოფეინი ახასიათებს. „უნივერსალურ ყავად“ ითვლება — ნებისმიერ ყავას ანიჭებს მეტ არომატს და უფრო გემრიელს ხდის.",
    },
    {
      name: "კოლუმბია",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "მოტკბო & ქაფიანი",
      description:
        "კლასიკური ყავების მოყვარულთათვის ერთ-ერთი საუკეთესო არჩევანი. ძალიან არომატული, კარგი ქაფიანობით და ოდნავი სიმსუყით. მირთმევისას ტოვებს მოტკბო გემოებს. უშაქროდ მისართმევად იდეალურია.",
    },
    {
      name: "ელ პუმა (კოსტა-რიკა)",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "სქელი ტანი",
      description:
        "ცნობილია ცინცხალი გემოებით და სასიამოვნო არომატით. ახასიათებს სქელი ტანი. კლასიკური ყავის იდეალური არჩევანია.",
    },
    {
      name: "ტარაზუ & ელ სალვადორი",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "დაბალანსებული",
      description:
        "ტარაზუ ცინცხალი გემოებით, საშუალო ტანითა და დაბალანსებული ხასიათით გამოირჩევა (ხშირად გამოიყენება გურმეტებში). ელ სალვადორს კი საშუალო ტანი, ნაზი არომატი და დაბალანსებული მჟავიანობა ახასიათებს, გამორჩეულად უხდება ესპრესოს.",
    },
    {
      name: "ნიკარაგუა",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "ციტრუსოვანი",
      description:
        "ცენტრალური ამერიკიდან გამორჩეული მისი სინაზით და სიმსუბუქით. ახასიათებს საშუალო ტანი, ციტრუსოვანი სიმჟავე და დაბალანსებული გემო.",
    },
    {
      name: "გვატემალა",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "შავი შოკოლადი",
      description:
        "მომხმარებლების ერთ-ერთი ფავორიტი. სქელი ტანი, საოცარი არომატი, სასიამოვნო მცირედი მჟავიანობა. მირთმევისას მარტივია შავი შოკოლადის ნოტების შეგრძნება.",
    },
    {
      name: "პანამა",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "ხილოვანი ნოტები",
      description:
        "ცნობილია კლასიკური არომატებით, მსუბუქი მჟავიანობით და ხილოვანი ნოტებით. ახასიათებს საშუალო ტანი და მირთმევისას მოტკბო გემოებს ტოვებს.",
    },
    {
      name: "პაპუა ახალი გვინეა",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "შოკოლადი & თხილი",
      description:
        "ხშირად სუმატრას და იავას მსგავსი არომატები ახასიათებს. ზოგადად, დაბალანსებული და ნოყიერი ყავაა, შოკოლადის და თხილოვანი ნოტების თანხლებით.",
    },
    {
      name: "ბალი (სპეც-რეზერვი)",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "სპეც-რეზერვი",
      description:
        "ბალი ჩვენი სპეც-რეზერვის ყავას წარმოადგენს. ახასიათებს მდიდრული, ეგზოტიკური გემოები და სქელი ტანი. სხვა ინდონეზიურ ყავებთან შედარებით, მეტად კომპლექსურია.",
    },
    {
      name: "სუმატრა",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "მუქი & სქელი ტანი",
      description:
        "ტენიანი ჰავა სუმატრას განსაკუთრებულ არომატებს სძენს. გამოირჩევა საკმაოდ მუქი, სქელი ტანით, მცირედი მჟავიანობით და ეგზოტიკური გემოებით.",
    },
    {
      name: "იავა",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "ოქროს მარცვალი",
      description:
        "ყავების დედოფალი, ოქროს მარცვალი. არომატული, სქელი ტანის და ნაზად მისართმევი. გამოირჩევა მაღალი კოფეინით, მცირედი მჟავიანობით და თხილოვანი ნოტებით.",
    },
    {
      name: "უგანდა ბუგისუ",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "ნაზი გემო",
      description:
        "ახასიათებს ნაზი გემო, მსუბუქი მჟავიანობა და გამორჩეული არომატი. სხვა აფრიკული ყავებისგან განსხვავებით ნაკლებად კომპლექსურია და შედარებით კლასიკური გემოები აქვს.",
    },
    {
      name: "ტანზანია (პიიბერი)",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "იშვიათი მარცვალი",
      description:
        "კილიმანჯაროს მთებიდან დაკრეფილი იშვიათი პიიბერის მარცვალი ხილოვანი და მდიდრული გემოებით. პიიბერი მუტაციური მარცვალია — ორი ნაყოფის ნაცვლად მხოლოდ ერთი გვხვდება.",
    },
    {
      name: "ეთიოპია (ირგაჩეფი)",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "ოქროს მარცვალი",
      description:
        "ყავის სამშობლო, ოქროს მარცვალი. ძლიერი არომატით, მჟავიანობით, მდიდრული გემოებითა და მაღალი კოფეინით — მთელი დღის ენერგიას ანიჭებს.",
    },
    {
      name: "კენია",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "ოქროს მარცვალი",
      description:
        "ოქროს მარცვალი. გამოარჩევს საოცარი არომატი, სქელი ტანი და მცირედი მჟავიანობა (ვულკანური ნიადაგის გამო). მომხმარებლებს სამუდამოდ ამახსოვრებს თავს.",
    },
    {
      name: "ბერძნული",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      tag: "ღია მოხალვა",
      description:
        "კლასიკური ბერძნული გემოების ყავა, მიიღება ბრაზილია სანტოსის ღია დამუშავებით. ღია ქაფი და მსუბუქად მისართმევი ხასიათი.",
    },

    // ================= არომატული და უკოფეინო =================
    {
      name: "უკოფეინო (100% არაბიკა)",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "უკოფეინო ყავა",
      tag: "0% კოფეინი",
      description:
        "სრულიად უკოფეინო, 100% არაბიკის მარცვალი, რომელსაც ბუნებრივად აქვს გამოცლილი კოფეინი (უმეტესად ნიკარაგუას მარცვლები). ძალიან გემრიელი და სასიამოვნოდ მისართმევია.",
    },
    {
      name: "შავი შოკოლადი",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "არომატული ყავა",
      tag: "ბრაზილია სანტოსი",
      description:
        "შავი შოკოლადის არომატზე დამუშავებული ბრაზილია სანტოსის ყავა, მსუბუქად და სასიამოვნოდ მისართმევი.",
    },
    {
      name: "ტკბილი კარამელი",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "არომატული ყავა",
      tag: "ბრაზილია სანტოსი",
      description:
        "ტკბილი კარამელის არომატზე დამუშავებული ბრაზილია სანტოსის ყავა, მსუბუქად და სასიამოვნოდ მისართმევი.",
    },
    {
      name: "ირლანდიური ნაღები",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "არომატული ყავა",
      tag: "ბრაზილია სანტოსი",
      description:
        "ირლანდიური ნაღების არომატზე დამუშავებული ბრაზილია სანტოსის ყავა, მსუბუქად და სასიამოვნოდ მისართმევი.",
    },
    {
      name: "ფრანგული ვანილი",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "არომატული ყავა",
      tag: "ბრაზილია სანტოსი",
      description:
        "ფრანგული ვანილის არომატზე დამუშავებული ბრაზილია სანტოსის ყავა, მსუბუქად და სასიამოვნოდ მისართმევი.",
    },
    {
      name: "ტყის თხილი",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "არომატული ყავა",
      tag: "ბრაზილია სანტოსი",
      description:
        "ტყის თხილის არომატზე დამუშავებული ბრაზილია სანტოსის ყავა, მსუბუქად და სასიამოვნოდ მისართმევი.",
    },

    // ================= შავი ჩაი =================
    {
      name: "ცეილონი",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      tag: "კლასიკური",
      description:
        "შრი ლანკა — ყველაზე პოპულარული შავი ჩაი, საშუალო ინტენსივობის.",
    },
    {
      name: "ინგლისური ბლენდი",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      tag: "დაბალანსებული",
      description:
        "ცეილონის, ასამის და დარჯელინგის ნაზავი — დაბალანსებული გემოების ჩაი.",
    },
    {
      name: "რუანდა",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      tag: "აფრიკა",
      description: "აფრიკა — ინტენსიური გემოს ჩაი რუანდას 11 მამულიდან.",
    },
    {
      name: "კენია კაიმოსი",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      tag: "აფრიკა",
      description: "აფრიკა — ინტენსიური გემოს მაღალმთიანი შავი ჩაი.",
    },
    {
      name: "შავი ჩაი ბროწეულით",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      tag: "დანამატებით",
      description: "შავი ჩაი + ბროწეულის წვენი + ასკილი + კარკადე.",
    },
    {
      name: "შავი ჩაი ალუბლით",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      tag: "დანამატებით",
      description: "შავი ჩაი + ალუბლები.",
    },
    {
      name: "ბერგამოტი (Earl Grey)",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      tag: "ციტრუსოვანი",
      description:
        "შავი ჩაი + ბერგამოტის ექსტრაქტი — ნაზი ციტრუსოვანი ნოტებით.",
    },
    {
      name: "ტროპიკული ცეცხლი",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      tag: "დანამატებით",
      description: "შავი ჩაი + ვარდის ფურცლები.",
    },

    // ================= მწვანე ჩაი =================
    {
      name: "მარგალიტი",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      tag: "ჩინეთი",
      description:
        "ჩინეთი — ინტენსიური გემოს მწვანე ჩაი განსაკუთრებული, ხელით დახვევის დამუშავებით.",
    },
    {
      name: "ჩუნ მიი",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      tag: "მსუბუქი",
      description:
        "ჩინეთი — მსუბუქი გემოს ჩაი, ცნობილი როგორც „ძვირფასი წარბი“.",
    },
    {
      name: "მწვანე მაიმუნი",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      tag: "დაბალანსებული",
      description: "ჩინეთი — დაბალანსებული გემოს კლასიკური მწვანე ჩაი.",
    },
    {
      name: "მწვანე იუნანი",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      tag: "უმაღლესი ხარისხი",
      description: "ჩინეთი — უმაღლესი ხარისხის, მსუბუქი გემოს ჩაი.",
    },
    {
      name: "მწვანე ჩაი ჯინჯერით",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      tag: "დანამატებით",
      description: "მწვანე ჩაი + ლიმონის ნაჭრები + ჯინჯერი + სტაფილო.",
    },
    {
      name: "მწიფე მანგო & მწვანე ჩაი",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      tag: "დანამატებით",
      description: "მწვანე ჩაი + მანგოს კუბები + პაპაიას კუბები + გულყვითელა.",
    },
    {
      name: "ჟასმინი",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      tag: "ყვავილოვანი",
      description:
        "მწვანე ჩაი + ჟასმინის ფურცლები — დაბალანსებული და სურნელოვანი ნაზავი ფუძიანის პროვინციიდან.",
    },
    {
      name: "რძიანი ულუნი",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი / ულუნი",
      tag: "რძის ორთქლზე",
      description:
        "მწვანე ჩაი დამუშავებული რძის ორთქლზე — ულუნისებრი დამუშავებით.",
    },

    // ================= მცენარეული ჩაი =================
    {
      name: "როიბუში (წითელი / მწვანე)",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      tag: "უკოფეინო",
      description:
        "სამხრეთ აფრიკა — მდიდარია ანტიოქსიდანტებით, სრულიად უკოფეინო.",
    },
    {
      name: "როიბუში ციტრუსით",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      tag: "უკოფეინო",
      description: "წითელი როიბუში + ციტრუსის ნაჭრები + ქაცვი.",
    },
    {
      name: "როიბუში ჟოლო და ვანილით",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      tag: "უკოფეინო",
      description: "წითელი როიბუში + ჟოლო + ვანილის არომატი.",
    },
    {
      name: "როიბუში ვარდის კოკრებით და ნუშით",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      tag: "უკოფეინო",
      description: "წითელი როიბუში + ნუშის ნატეხები + ვარდის კოკრები/ფურცლები.",
    },
    {
      name: "ჯადოსნური მწვანე",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      tag: "უკოფეინო",
      description: "მწვანე როიბუში + მანგოს ნაჭრები + სტაფილოს ნაჭრები.",
    },
    {
      name: "ქალბატონი გვირილა",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      tag: "დამამშვიდებელი",
      description: "ასკილი + ციტრუსის ნაჭრები + გვირილები + პიტნა.",
    },
    {
      name: "სიცილიური ფორთოხალი",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      tag: "ციტრუსოვანი",
      description: "ფორთოხლის ნაჭრები + ვაშლის ნაჭრები + კარკადე.",
    },
    {
      name: "კარკადე",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      tag: "უკოფეინო & ვიტამინი C",
      description:
        "ხასხასა წითელი ფერისა და ოდნავ მჟავე გემოს სასმელი. მდიდარია ანტიოქსიდანტებით, ბეტა-კაროტინითა და ვიტამინი C-ით. ხელს უწყობს წნევის, ქოლესტერინისა და სისხლში შაქრის რეგულირებას, ღვიძლის დეტოქსს და ანთების პრევენციას. (თუ იღებთ წნევის წამლებს, გაიარეთ კონსულტაცია ექიმთან).",
    },

    // ================= ხილის ჩაი =================
    {
      name: "ველური ალუბალი",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      tag: "კარკადე",
      description: "კარკადე + ვარდის ფურცლები + ვაშლის ნაჭრები + ალუბლები.",
    },
    {
      name: "ტყის კენკრა",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      tag: "კენკროვანი",
      description:
        "კენკრა + შავი მოცხარის ფოთლები + მოცვი + კარკადე + ვაშლის ნაჭრები.",
    },
    {
      name: "პაპას კენკრის ბაღი",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      tag: "კენკროვანი",
      description:
        "შავი მოცხარი + მაყვალი + ჟოლო + კარკადე + მარწყვის ნაჭრები.",
    },
    {
      name: "12 კენკრა",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      tag: "კენკროვანი",
      description: "ანწლის ნაყოფი + ყურძენი + ქლიავი + კარკადე + თუთა + ჟოლო.",
    },
    {
      name: "ხილის კოქტეილი",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      tag: "არომატული",
      description: "კარკადე + ასკილი + ყურძენი + დარიჩინის ჩხირები + მოცვი.",
    },
    {
      name: "ნაღები რომით",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      tag: "დესერტული",
      description: "კარკადე + ყურძნის ჩირი + მაყვალი + შავი კენკრა + ჟოლო.",
    },
    {
      name: "ხილის ბაღი",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      tag: "ციტრუსი",
      description: "კარკადე + ვარდის ფურცლები + ვაშლის ნაჭრები + ციტრუსი.",
    },
    {
      name: "სიყვარულის ელექსირი",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      tag: "პიკანტური",
      description:
        "ვაშლის ჩირი + კარკადე + ასკილი + პერუს წიწაკა + მარწყვის ნაჭრები.",
    },
    {
      name: "მარწყვი პიტნით",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      tag: "გამაგრილებელი",
      description: "მარწყვის კუბები + პიტნა + ვაშლის ჩირი.",
    },
    {
      name: "იამაიკის წყაროები",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      tag: "ტროპიკული",
      description:
        "კარკადე + ვარდის ფურცლები + მანგოს & ანანასის ნაჭრები + სტაფილო.",
    },
    {
      name: "გაზაფხულის ელჩი",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      tag: "მსუბუქი",
      description:
        "ვაშლის ნაჭრები + ლიმონის მცენარე/ვერბენა + ღიღილოს ფურცლები.",
    },

    // ================= სხვა / სპეციალური ჩაი =================
    {
      name: "ჩინური პუ ერი",
      type: "tea",
      category: "special-tea",
      categoryLabel: "პუ ერი",
      tag: "დაძველებული",
      description:
        "ჩინეთი — შავი ჩაი პუერისებრი დამუშავებით, ცნობილი როგორც ჩაის სამყაროს ვისკი.",
    },
  ];

  const coffeeSection = document.getElementById("coffee");
  const teaSection = document.getElementById("tea");
  const coffeeGrid = document.getElementById("coffeeGrid");
  const teaGrid = document.getElementById("teaGrid");
  const noResults = document.getElementById("noResults");
  const searchInput = document.getElementById("searchInput");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("productModal");
  const modalClose = document.getElementById("modalClose");

  let currentCategory = "all";

  function createCard(item) {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
            <div class="product-card-top">
                <span class="product-badge">${item.categoryLabel}</span>
                <span class="product-tag">${item.tag}</span>
            </div>
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <button type="button" class="card-more-btn">სრულად ნახვა →</button>
        `;
    card.addEventListener("click", () => openModal(item));
    return card;
  }

  function renderProducts(list) {
    coffeeGrid.innerHTML = "";
    teaGrid.innerHTML = "";

    const coffees = list.filter((item) => item.type === "coffee");
    const teas = list.filter((item) => item.type === "tea");

    if (list.length === 0) {
      coffeeSection.style.display = "none";
      teaSection.style.display = "none";
      noResults.style.display = "block";
      return;
    }

    noResults.style.display = "none";

    if (coffees.length > 0) {
      coffeeSection.style.display = "block";
      coffees.forEach((item) => coffeeGrid.appendChild(createCard(item)));
    } else {
      coffeeSection.style.display = "none";
    }

    if (teas.length > 0) {
      teaSection.style.display = "block";
      teas.forEach((item) => teaGrid.appendChild(createCard(item)));
    } else {
      teaSection.style.display = "none";
    }
  }

  function filterProducts() {
    const query = searchInput.value.toLowerCase().trim();
    const filtered = products.filter((item) => {
      const matchCategory =
        currentCategory === "all" || item.category === currentCategory;
      const matchSearch =
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tag.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchCategory && matchSearch;
    });
    renderProducts(filtered);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category;
      filterProducts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
  }

  function openModal(item) {
    document.getElementById("modalBadge").textContent = item.categoryLabel;
    document.getElementById("modalTitle").textContent = item.name;
    document.getElementById("modalSubtitle").textContent = item.tag;
    document.getElementById("modalDesc").textContent = item.description;
    modal.classList.add("open");
  }

  if (modalClose) {
    modalClose.addEventListener("click", () => modal.classList.remove("open"));
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  renderProducts(products);
});
